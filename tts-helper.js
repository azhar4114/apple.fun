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

  function playBrowserSpeech(text, lang, rate) {
    if (!('speechSynthesis' in global)) return;
    var voice = findVoice(lang);
    var utter = new SpeechSynthesisUtterance(text);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || lang;
    } else {
      utter.lang = lang;
    }
    utter.rate = rate || 0.82;
    global.speechSynthesis.speak(utter);
  }

  function playFallbackTts(text, lang, rate) {
    var shortLang = (lang || 'en').toLowerCase().split('-')[0];
    var url = 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' +
      encodeURIComponent(shortLang) + '&q=' + encodeURIComponent(text);

    currentAudio = new Audio(url);
    currentAudio.onerror = function() {
      playBrowserSpeech(text, lang, rate);
    };
    var playPromise = currentAudio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function() {
        playBrowserSpeech(text, lang, rate);
      });
    }
  }

  function speak(text, lang, rate) {
    if (!text) return;
    stopAudio();

    var shortLang = (lang || 'en').toLowerCase().split('-')[0];
    if (shortLang === 'te' || shortLang === 'hi' || shortLang === 'ur' || shortLang === 'ar') {
      playFallbackTts(text, lang, rate);
      return;
    }

    var voice = findVoice(lang);
    if ('speechSynthesis' in global && voice) {
      playBrowserSpeech(text, lang, rate);
      return;
    }

    playFallbackTts(text, lang, rate);
  }

  global.AFORAPPLE_TTS = {
    speak: speak,
    stop: stopAudio
  };
})(window);
