var aud;
var gap = 1200;
var audTime = [];
var pauseTimeout = null;

var app = angular.module("newApp", []);

app.directive('loader', function($http, $templateCache) {
  return {
    restrict: 'E',
    link: function(scope, element) {
      $http.get('loader.html', { cache: $templateCache }).then(function(response) {
        element.html(response.data);
      });
    }
  };
});

app.controller('appCtrl', function($scope) {
  var cfg = window.ALPHABET_TEST_CONFIG || {};
  var defaultChars = cfg.defaultChars || [];
  var messages = cfg.messages || {};

  if (cfg.aud) {
    aud = new Audio(cfg.aud);
    aud.load();
  }
  if (cfg.audTime && cfg.audTime.length) {
    audTime = cfg.audTime;
  }

  $scope.chars = defaultChars.map(function(item, idx) {
    return { idx: idx, c: item.c };
  });

  $scope.modes = cfg.modes || [];
  $scope.selectedMode = $scope.modes.length ? $scope.modes[0].id : 'all';
  $scope.questionLimit = cfg.questionLimit || 10;
  $scope.stage = 'start';
  $scope.audioReady = !!(cfg.speechLang || (aud && audTime && audTime.length));
  $scope.questions = [];
  $scope.currentIndex = 0;
  $scope.currentQuestion = null;
  $scope.score = 0;
  $scope.streak = 0;
  $scope.answered = false;
  $scope.isCorrect = false;
  $scope.selectedOptionIdx = null;
  $scope.missedLetters = [];
  $scope.messages = messages;

  var PROGRESS_KEY = 'aforapple-quiz-progress';

  function loadProgress() {
    try {
      var raw = localStorage.getItem(PROGRESS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function getRecentScores() {
    return loadProgress().filter(function(entry) {
      return entry && entry.page === document.title;
    }).slice(-3);
  }

  function saveProgress(score, total) {
    try {
      var entries = loadProgress();
      entries.push({
        page: document.title,
        score: score,
        total: total,
        date: new Date().toISOString()
      });
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(entries.slice(-20)));
    } catch (e) {}
    $scope.recentScores = getRecentScores();
  }

  $scope.recentScores = getRecentScores();

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getModePool() {
    var mode = $scope.modes.filter(function(m) {
      return m.id === $scope.selectedMode;
    })[0] || $scope.modes[0];

    return $scope.chars.filter(function(item) {
      var hasAudio = cfg.speechLang ? true : audTime[item.idx] !== undefined;
      if (mode.indices) {
        return mode.indices.indexOf(item.idx) !== -1 && hasAudio;
      }
      return item.idx >= mode.start && item.idx <= mode.end && hasAudio;
    });
  }

  $scope.selectMode = function(modeId) {
    $scope.selectedMode = modeId;
  };

  $scope.playLetter = function(ind) {
    if (cfg.speechLang && (!aud || !audTime || audTime[ind] === undefined)) {
      if ($scope.chars[ind]) {
        if (window.AFORAPPLE_TTS) {
          window.AFORAPPLE_TTS.speak($scope.chars[ind].c, cfg.speechLang, 0.8);
        } else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          var utter = new SpeechSynthesisUtterance($scope.chars[ind].c);
          utter.lang = cfg.speechLang;
          utter.rate = 0.8;
          window.speechSynthesis.speak(utter);
        }
      }
      return;
    }
    if (!aud || !audTime || audTime[ind] === undefined) return;
    if (pauseTimeout) {
      clearTimeout(pauseTimeout);
      pauseTimeout = null;
    }

    var item = audTime[ind];
    var start, end;
    if (typeof item === 'number') {
      start = item;
      end = audTime[ind + 1] !== undefined ? audTime[ind + 1] : start + (gap / 1000);
    } else {
      start = item.s !== undefined ? item.s : item.start;
      end = item.e !== undefined ? item.e : item.end;
    }

    if (start !== undefined && !isNaN(start)) {
      aud.pause();
      aud.currentTime = start;
    }
    aud.play();

    var durationMs = (end !== undefined && !isNaN(end) && start !== undefined && !isNaN(start))
      ? Math.max(0, (end - start) * 1000)
      : gap;

    pauseTimeout = setTimeout(function() {
      aud.pause();
    }, durationMs);
  };

  $scope.playCurrentSound = function() {
    if ($scope.currentQuestion) {
      $scope.playLetter($scope.currentQuestion.target.idx);
    }
  };

  $scope.startTest = function() {
    var pool = getModePool();
    if (pool.length < 4) return;

    var total = Math.min($scope.questionLimit, pool.length);
    var targets = shuffle(pool).slice(0, total);

    $scope.questions = targets.map(function(target) {
      var distractors = shuffle(pool.filter(function(item) {
        return item.idx !== target.idx;
      })).slice(0, 3);
      return {
        target: target,
        options: shuffle([target].concat(distractors))
      };
    });

    $scope.currentIndex = 0;
    $scope.currentQuestion = $scope.questions[0];
    $scope.score = 0;
    $scope.streak = 0;
    $scope.answered = false;
    $scope.isCorrect = false;
    $scope.selectedOptionIdx = null;
    $scope.missedLetters = [];
    $scope.stage = 'quiz';

    $scope.playCurrentSound();
  };

  $scope.chooseOption = function(opt) {
    if ($scope.answered) return;

    $scope.answered = true;
    $scope.selectedOptionIdx = opt.idx;

    if (opt.idx === $scope.currentQuestion.target.idx) {
      $scope.isCorrect = true;
      $scope.score += 1;
      $scope.streak += 1;
      if (typeof confetti === 'function' && (!window.settings || settings.confettiEnabled !== false)) {
        confetti({ particleCount: 35, spread: 80, origin: { y: 0.6 } });
      }
    } else {
      $scope.isCorrect = false;
      $scope.streak = 0;
      $scope.missedLetters.push($scope.currentQuestion.target);
    }
  };

  $scope.nextQuestion = function() {
    if ($scope.currentIndex + 1 < $scope.questions.length) {
      $scope.currentIndex += 1;
      $scope.currentQuestion = $scope.questions[$scope.currentIndex];
      $scope.answered = false;
      $scope.isCorrect = false;
      $scope.selectedOptionIdx = null;
      $scope.playCurrentSound();
    } else {
      $scope.stage = 'summary';
      saveProgress($scope.score, $scope.questions.length);
      if ($scope.score === $scope.questions.length && typeof confetti === 'function' && (!window.settings || settings.confettiEnabled !== false)) {
        confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 } });
      }
    }
  };

  $scope.backToModes = function() {
    $scope.stage = 'start';
  };

  $scope.summaryMessage = function() {
    if (!$scope.questions.length) return '';
    var pct = ($scope.score / $scope.questions.length) * 100;
    if (pct === 100) return messages.perfect || 'Perfect Score!';
    if (pct >= 80) return messages.great || 'Great Job!';
    if (pct >= 50) return messages.good || 'Good Effort!';
    return messages.practice || 'Keep Practicing!';
  };

  $scope.initiate = function(data) {
    if (data) {
      if (data.aud) {
        aud = new Audio(data.aud);
        aud.load();
      }
      if (data.audTime) {
        audTime = data.audTime;
      }
    }
    $('#loader').hide();
    $scope.chars = defaultChars.map(function(item, idx) {
      var audioItem = (audTime && audTime[idx]) ? audTime[idx] : {};
      return {
        idx: idx,
        c: (audioItem && audioItem.c) ? audioItem.c : item.c
      };
    });
    $scope.audioReady = !!(cfg.speechLang || (aud && audTime && audTime.length));
  };

  function onKeyDown(e) {
    if ($scope.stage !== 'quiz' || !$scope.currentQuestion) return;
    if (!$scope.answered && e.key >= '1' && e.key <= '4') {
      var opt = $scope.currentQuestion.options[parseInt(e.key, 10) - 1];
      if (opt) {
        $scope.$applyAsync(function() {
          $scope.chooseOption(opt);
        });
      }
    } else if ($scope.answered && e.key === 'Enter') {
      e.preventDefault();
      $scope.$applyAsync(function() {
        $scope.nextQuestion();
      });
    }
  }

  window.addEventListener('keydown', onKeyDown);
  $scope.$on('$destroy', function() {
    window.removeEventListener('keydown', onKeyDown);
  });
});
