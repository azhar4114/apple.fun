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

app.controller('appCtrl', function($scope, $timeout) {
  var cfg = window.MATRA_CONFIG || {};
  var playAllTimer = null;

  $scope.matras = cfg.matras || [];
  $scope.consonants = cfg.consonants || [];
  $scope.selectedConsonant = $scope.consonants[0] || '';
  $scope.activeIdx = -1;
  $scope.playingAll = false;

  $scope.selectConsonant = function(c) {
    $scope.stopPlayAll();
    $scope.selectedConsonant = c;
    $scope.activeIdx = -1;
  };

  $scope.combinedText = function(m) {
    return $scope.selectedConsonant + (m.sign || '');
  };

  function speakText(text) {
    var lang = cfg.speechLang || 'en-IN';
    if (window.AFORAPPLE_TTS) {
      window.AFORAPPLE_TTS.speak(text, lang, 0.85);
      return;
    }
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  }

  $scope.playMatra = function(m, idx) {
    $scope.activeIdx = idx;
    var text = (m.speechPrefix || '') + $scope.combinedText(m) + (m.speechSuffix || '');
    speakText(text);
  };

  $scope.stopPlayAll = function() {
    if (playAllTimer) {
      $timeout.cancel(playAllTimer);
      playAllTimer = null;
    }
    $scope.playingAll = false;
  };

  $scope.togglePlayAll = function() {
    if ($scope.playingAll) {
      $scope.stopPlayAll();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      return;
    }
    $scope.playingAll = true;
    var i = 0;

    function step() {
      if (!$scope.playingAll || i >= $scope.matras.length) {
        $scope.playingAll = false;
        $scope.activeIdx = -1;
        return;
      }
      $scope.playMatra($scope.matras[i], i);
      i += 1;
      playAllTimer = $timeout(step, 1200);
    }

    step();
  };

  $scope.initiate = function() {
    $('#loader').hide();
  };

  $timeout(function() {
    $('#loader').hide();
  }, 600);
});
