(function(global) {
  var currentAudio = null;
  var cachedVoices = [];

  function loadVoices() {
    if (!('speechSynthesis' in global)) return [];
    cachedVoices = global.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ('speechSynthesis' in global) {
    loadVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function findVoice(lang) {
    var voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length || !lang) return null;
    var target = lang.toLowerCase();
    var shortLang = target.split('-')[0];

    for (var i = 0; i < voices.length; i++) {
      if ((voices[i].lang || '').toLowerCase() === target) {
        return voices[i];
      }
    }
    for (var j = 0; j < voices.length; j++) {
      if ((voices[j].lang || '').toLowerCase().indexOf(shortLang) === 0) {
        return voices[j];
      }
    }
    return null;
  }

  function stopAudio() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if ('speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function playFallbackTts(text, lang) {
    var shortLang = (lang || 'en').toLowerCase().split('-')[0];
    var url = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' +
      encodeURIComponent(shortLang) + '&q=' + encodeURIComponent(text);

    currentAudio = new Audio(url);
    var playPromise = currentAudio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function() {
        // Last resort: try browser speechSynthesis even if no matching voice was listed
        if ('speechSynthesis' in global) {
          var utter = new SpeechSynthesisUtterance(text);
          utter.lang = lang;
          utter.rate = 0.82;
          global.speechSynthesis.speak(utter);
        }
      });
    }
  }

  function speak(text, lang, rate) {
    if (!text) return;
    stopAudio();

    var voice = findVoice(lang);
    if ('speechSynthesis' in global && voice) {
      var utter = new SpeechSynthesisUtterance(text);
      utter.voice = voice;
      utter.lang = voice.lang || lang;
      utter.rate = rate || 0.82;
      global.speechSynthesis.speak(utter);
      return;
    }

    playFallbackTts(text, lang);
  }

  global.AFORAPPLE_TTS = {
    speak: speak,
    stop: stopAudio
  };
})(window);
