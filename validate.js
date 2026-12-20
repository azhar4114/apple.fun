const AFORAPPLE_PUBLIC_PATHS = [
  "/",
  "/index.html",
  "/brochure.html",
  "/contact.html",
  "/privacy.html",
  "/terms.html",
  "/thank-you.html",
  "/teacher-guide.html",
  "/pilot-report.html"
];

const AFORAPPLE_SAMPLE_PATHS = [
  "/Alphabet.html",
  "/englishTest.html",
  "/phonics.html",
  "/trace.html"
];

const AFORAPPLE_ACCESS_STORAGE_KEY = "aforapple-access-state";
const AFORAPPLE_REPORT_STORAGE_KEY = "aforapple-pilot-report";
const AFORAPPLE_WORKSPACE_STORAGE_KEY = "aforapple-teacher-workspace";
const AFORAPPLE_CACHE_TTL = 19 * 60 * 60 * 1000;

function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = "expires=" + d.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1, c.length);
    }
    if (c.indexOf(nameEQ) === 0) {
      return c.substring(nameEQ.length, c.length);
    }
  }
  return null;
}

function clearCookie(name) {
  document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
}

function getNormalizedPath() {
  const pathname = window.location.pathname || "/";
  if (pathname === "") {
    return "/";
  }
  return pathname;
}

function isPublicPath(pathname) {
  return AFORAPPLE_PUBLIC_PATHS.indexOf(pathname) !== -1;
}

function isSamplePath(pathname) {
  return AFORAPPLE_SAMPLE_PATHS.indexOf(pathname) !== -1;
}

function isProtectedPath(pathname) {
  return !isPublicPath(pathname) && !isSamplePath(pathname);
}

function parseJson(value, fallback) {
  if (!value) {
    return fallback;
  }
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function getDeviceId() {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = "device-" + Math.random().toString(36).slice(2, 18);
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
}

function nowIso() {
  return new Date().toISOString();
}

function currentLessonSlug() {
  const path = getNormalizedPath();
  if (path === "/" || path === "/index.html") {
    return "home";
  }
  return path.replace(/^\//, "").replace(/\.html$/, "").replace(/[^a-zA-Z0-9-_]/g, "-");
}

function getAccessHelpers() {
  if (window.AFORAPPLE_UTILS) {
    return window.AFORAPPLE_UTILS;
  }

  function getAccessState() {
    return parseJson(localStorage.getItem(AFORAPPLE_ACCESS_STORAGE_KEY), {
      state: "sample",
      label: "Sample lesson",
      deviceId: getDeviceId(),
      updatedAt: nowIso()
    });
  }

  function setAccessState(nextState) {
    const current = getAccessState();
    const merged = {
      state: nextState && nextState.state ? nextState.state : current.state,
      label: nextState && nextState.label ? nextState.label : current.label,
      schoolKey: nextState && nextState.schoolKey ? nextState.schoolKey : current.schoolKey,
      schoolName: nextState && nextState.schoolName ? nextState.schoolName : current.schoolName,
      accessLevel: nextState && nextState.accessLevel ? nextState.accessLevel : current.accessLevel,
      deviceId: getDeviceId(),
      updatedAt: nowIso()
    };
    localStorage.setItem(AFORAPPLE_ACCESS_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  }

  function getReport() {
    return parseJson(localStorage.getItem(AFORAPPLE_REPORT_STORAGE_KEY), {
      createdAt: nowIso(),
      lastSeenAt: nowIso(),
      deviceId: getDeviceId(),
      accessState: "sample",
      schoolKey: "",
      schoolName: "",
      lessonVisits: {}
    });
  }

  function saveReport(report) {
    report.deviceId = getDeviceId();
    report.lastSeenAt = nowIso();
    localStorage.setItem(AFORAPPLE_REPORT_STORAGE_KEY, JSON.stringify(report));
  }

  function renderAccessBadge(target, accessState) {
    const host = target || document.querySelector(".header") || document.body;
    const state = accessState || getAccessState();
    let badge = document.getElementById("aforapple-access-badge");

    // Check URL query parameters for custom school branding
    const urlParams = new URLSearchParams(window.location.search);
    const customSchool = urlParams.get("school") || state.schoolName || "";

    if (!badge) {
      badge = document.createElement("div");
      badge.id = "aforapple-access-badge";
      badge.style.display = "inline-flex";
      badge.style.alignItems = "center";
      badge.style.padding = "8px 16px";
      badge.style.borderRadius = "999px";
      badge.style.fontFamily = "'Inter', sans-serif";
      badge.style.fontWeight = "700";
      badge.style.fontSize = "14px";
      badge.style.marginTop = "12px";
      badge.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
    }

    if (customSchool) {
      badge.style.background = "linear-gradient(45deg, #ff9a9e 0%, #fecfef 100%)";
      badge.style.color = "#10172e";
      badge.style.border = "1px solid rgba(255, 255, 255, 0.6)";
      badge.textContent = "✨ Exclusive 14-Day Pilot for " + customSchool;
    } else if (state.state === "pilot") {
      badge.style.background = "#fff4d6";
      badge.style.color = "#7a4f01";
      badge.textContent = (state.label || "School pilot active") + (state.schoolName ? " - " + state.schoolName : "");
    } else if (state.state === "licensed") {
      badge.style.background = "#e7f1ff";
      badge.style.color = "#0f4c81";
      badge.textContent = (state.label || "Licensed school access") + (state.schoolName ? " - " + state.schoolName : "");
    } else {
      badge.style.background = "rgba(255, 255, 255, 0.15)";
      badge.style.color = "#fff";
      badge.style.border = "1px solid rgba(255, 255, 255, 0.3)";
      badge.textContent = state.label || "Sample classroom lesson";
    }

    if (!badge.parentNode) {
      host.appendChild(badge);
    }

    return badge;
  }

  function recordLessonUsage(options) {
    const report = getReport();
    const accessState = options && options.accessState ? options.accessState : "sample";
    const slug = options && options.lessonSlug ? options.lessonSlug : currentLessonSlug();
    const title = options && options.title ? options.title : document.title;
    const schoolKey = options && options.schoolKey ? options.schoolKey : "";

    if (!report.lessonVisits[slug]) {
      report.lessonVisits[slug] = {
        slug: slug,
        title: title,
        accessState: accessState,
        schoolKey: schoolKey,
        firstSeen: nowIso(),
        lastSeen: nowIso(),
        sessionCount: 0
      };
    }

    report.accessState = accessState;
    report.lessonVisits[slug].title = title;
    report.lessonVisits[slug].accessState = accessState;
    report.lessonVisits[slug].schoolKey = schoolKey;
    report.lessonVisits[slug].lastSeen = nowIso();
    report.lessonVisits[slug].sessionCount += 1;
    saveReport(report);
  }

  return {
    getAccessState: getAccessState,
    setAccessState: setAccessState,
    renderAccessBadge: renderAccessBadge,
    recordLessonUsage: recordLessonUsage,
    getReport: getReport,
    saveReport: saveReport,
    getDeviceId: getDeviceId
  };
}

function accessStateFromResponse(resp) {
  const accessLevel = resp && resp.accessLevel ? String(resp.accessLevel).toLowerCase() : "";
  if (accessLevel === "licensed") {
    return {
      state: "licensed",
      label: "Licensed school access",
      accessLevel: resp.accessLevel
    };
  }
  if (accessLevel === "trial" || accessLevel === "pilot") {
    return {
      state: "pilot",
      label: "School pilot active",
      accessLevel: resp.accessLevel
    };
  }
  return {
    state: "sample",
    label: "Sample lesson",
    accessLevel: resp && resp.accessLevel ? resp.accessLevel : "Sample"
  };
}

function applyAccessDecorations(resp) {
  const helpers = getAccessHelpers();
  const current = helpers.getAccessState ? helpers.getAccessState() : {};
  const derived = accessStateFromResponse(resp);
  const schoolKey = resp && resp.schoolKey ? resp.schoolKey : current.schoolKey || getCookie("activationKey") || "";
  const schoolName = resp && resp.schoolName ? resp.schoolName : current.schoolName || "";
  const nextState = helpers.setAccessState({
    state: derived.state,
    label: derived.label,
    schoolKey: schoolKey,
    schoolName: schoolName,
    accessLevel: derived.accessLevel
  });

  const badgeHost =
    document.querySelector("[data-access-badge-target]") ||
    document.querySelector(".header") ||
    document.body;

  if (helpers.renderAccessBadge) {
    helpers.renderAccessBadge(badgeHost, nextState);
  }

  if (helpers.recordLessonUsage) {
    helpers.recordLessonUsage({
      accessState: nextState.state,
      lessonSlug: currentLessonSlug(),
      title: document.title,
      schoolKey: nextState.schoolKey || ""
    });
  }
}

function changeBackground(backgroundImages) {
  if (!backgroundImages || !backgroundImages.length) {
    return;
  }
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  if (settings.backgroundEnabled) {
    document.body.style.backgroundImage = 'url("images/' + backgroundImages[randomIndex] + '")';
  }
}

function sampleDataAvailable() {
  return !!window.AFORAPPLE_SAMPLE_DATA;
}

function useSampleMode() {
  const sampleResponse = {
    status: "success",
    accessLevel: "Sample",
    data: window.AFORAPPLE_SAMPLE_DATA || null
  };
  passData(sampleResponse);
  applyAccessDecorations(sampleResponse);
}

function handlePublicPageWithoutValidation() {
  const helpers = getAccessHelpers();
  helpers.setAccessState({
    state: "sample",
    label: "Public school pilot page",
    schoolKey: "",
    schoolName: "",
    accessLevel: "Public"
  });
  const badgeTarget = document.querySelector("[data-access-badge-target]");
  if (badgeTarget && helpers.renderAccessBadge) {
    helpers.renderAccessBadge(badgeTarget, helpers.getAccessState());
  }
  if (helpers.recordLessonUsage) {
    helpers.recordLessonUsage({
      accessState: "sample",
      lessonSlug: currentLessonSlug(),
      title: document.title,
      schoolKey: ""
    });
  }
}

function passData(resp) {
  if (resp && resp.data != null) {
    const scopeElement = document.getElementById("controller");
    const ngScope = scopeElement && window.angular ? angular.element(scopeElement).scope() : null;

    if (ngScope && ngScope.initiate) {
      ngScope.$applyAsync(function() {
        ngScope.initiate(resp.data);
      });
    }

    if (resp.data.bg && resp.data.bg.length > 0) {
      changeBackground(resp.data.bg);
    }

    if (typeof attachListeners === "function") {
      setTimeout(attachListeners, 500);
    }
  }
}

function getCacheKeyFromUrl(url, scopeKey) {
  const match = url.match(/\/([\w-]+)(?:\.html)?(?:[#?].*)?$/);
  const scope = scopeKey ? String(scopeKey).trim().toLowerCase() : "public";
  if (!match || !match[1]) {
    return "aforapple-cache:index:" + scope;
  }
  if (match[1] === "aforapple.fun" || match[1] === "www") {
    return "aforapple-cache:index:" + scope;
  }
  return "aforapple-cache:" + match[1] + ":" + scope;
}

function getValidationUrl() {
  if (window.AFORAPPLE_DATA_PAGE) {
    return window.location.href.replace(/\/[^/?#]+(?:[?#].*)?$/, "/" + window.AFORAPPLE_DATA_PAGE);
  }
  return window.location.href;
}

function validateKeyWithRateLimit(key, ipAddress) {
  const validationUrl = getValidationUrl();
  const data = new URLSearchParams();
  data.append("key", key);
  data.append("action", "validate");
  data.append("deviceId", getDeviceId());
  data.append("ip", ipAddress);
  data.append("url", validationUrl);

  const cacheKey = getCacheKeyFromUrl(validationUrl, key);
  const cachedData = localStorage.getItem(cacheKey);
  const parsedCache = parseJson(cachedData, null);
  const now = new Date().getTime();

  if (parsedCache && parsedCache.cacheExpiry && now < parseInt(parsedCache.cacheExpiry, 10)) {
    passData(parsedCache);
    applyAccessDecorations(parsedCache);
    return;
  }

  sendReq(data, function(resp) {
    if (resp && resp.status === "success") {
      resp.cacheExpiry = now + AFORAPPLE_CACHE_TTL;
      localStorage.setItem(cacheKey, JSON.stringify(resp));
      passData(resp);
      applyAccessDecorations(resp);
      return;
    }

    if (isSamplePath(getNormalizedPath()) && sampleDataAvailable()) {
      useSampleMode();
      return;
    }

    if (isPublicPath(getNormalizedPath())) {
      handlePublicPageWithoutValidation();
      return;
    }

    document.body.remove();
    window.location.href = "/brochure.html";
  });
}

function checkKeyValidation() {
  const pathname = getNormalizedPath();
  const key = getCookie("activationKey");

  if (isSamplePath(pathname) && !key && sampleDataAvailable()) {
    useSampleMode();
    return;
  }

  if (isPublicPath(pathname) && !key) {
    handlePublicPageWithoutValidation();
    return;
  }

  if (!key && isProtectedPath(pathname)) {
    document.body.remove();
    window.location.href = "/brochure.html";
    return;
  }

  if (!key) {
    return;
  }

  getUserIP(function(ip) {
    if (ip || ip === "") {
      validateKeyWithRateLimit(key, ip || "");
    } else if (isSamplePath(pathname) && sampleDataAvailable()) {
      useSampleMode();
    } else if (isPublicPath(pathname)) {
      handlePublicPageWithoutValidation();
    } else {
      validateKeyWithRateLimit(key, "");
    }
  });
}

function clearAforappleSessionStorage() {
  localStorage.removeItem(AFORAPPLE_ACCESS_STORAGE_KEY);
  localStorage.removeItem(AFORAPPLE_REPORT_STORAGE_KEY);
  localStorage.removeItem(AFORAPPLE_WORKSPACE_STORAGE_KEY);

  const cacheKeys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.indexOf("aforapple-cache:") === 0) {
      cacheKeys.push(key);
    }
  }

  cacheKeys.forEach(function(key) {
    localStorage.removeItem(key);
  });
}

function setActivationMessage(message, tone) {
  const host = document.getElementById("activation-message");
  if (!host) {
    return;
  }

  host.textContent = message || "";
  if (tone) {
    host.setAttribute("data-tone", tone);
  } else {
    host.removeAttribute("data-tone");
  }
}

function syncActivationUi() {
  const resetButton = document.getElementById("activation-reset-button");
  const input = document.getElementById("activation-key-input");
  const hasKey = !!getCookie("activationKey");

  if (resetButton) {
    resetButton.style.display = hasKey ? "inline-flex" : "none";
  }

  if (input && hasKey) {
    input.placeholder = "Replace saved school key";
  }
}

function activateSchoolKey(event) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  const input = document.getElementById("activation-key-input");
  const button = document.getElementById("activation-submit-button");
  const key = input ? String(input.value || "").trim() : "";

  if (!key) {
    setActivationMessage("Enter a school key to activate this device.", "error");
    return;
  }

  if (button) {
    button.disabled = true;
    button.textContent = "Activating...";
  }
  setActivationMessage("Checking your school key...", "");

  getUserIP(function(ip) {
    const request = new URLSearchParams();
    request.append("key", key);
    request.append("action", "activate");
    request.append("deviceId", getDeviceId());
    request.append("ip", ip || "");
    request.append("url", window.location.href);

    sendReq(request, function(resp) {
      if (button) {
        button.disabled = false;
        button.textContent = "Activate";
      }

      if (resp && resp.status === "success") {
        clearAforappleSessionStorage();
        setCookie("activationKey", key, 30);
        setActivationMessage("School key accepted. Activating this device and opening the full lesson library...", "success");
        window.setTimeout(function() {
          window.location.reload();
        }, 300);
        return;
      }

      setActivationMessage("That key could not be validated. Check the key and try again.", "error");
    });
  });
}

function resetActivation() {
  clearCookie("activationKey");
  clearAforappleSessionStorage();
  setActivationMessage("This device is back in public sample mode.", "success");
  syncActivationUi();

  if (document.body.classList.contains("catalog-ready")) {
    window.location.href = "/index.html";
    return;
  }

  const input = document.getElementById("activation-key-input");
  if (input) {
    input.value = "";
    input.placeholder = "Enter school key";
  }
}

function initializeActivationForm() {
  const form = document.getElementById("activation-form");
  if (form) {
    form.addEventListener("submit", activateSchoolKey);
  }
  syncActivationUi();
}

function sendReq(req, callback) {
  const url = "https://script.google.com/macros/s/AKfycbyMa7q95YC4y3A6dZgTSG90YUWJMCKebImZqZnk3FxcrtDkltif2KNDQFKbpFVWnSQp/exec";
  const date = new Date();
  req.append(
    "TS",
    date.getFullYear() +
      "-" +
      ("0" + (date.getMonth() + 1)).slice(-2) +
      "-" +
      ("0" + date.getDate()).slice(-2) +
      "T" +
      ("0" + date.getHours()).slice(-2) +
      "." +
      ("0" + date.getMinutes()).slice(-2) +
      "." +
      ("0" + date.getSeconds()).slice(-2)
  );

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: req
  })
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      callback(data);
    })
    .catch(function(error) {
      console.error("Error:", error);
      callback({
        status: "error",
        message: "Network error"
      });
    });
}

function getUserIP(callback) {
  fetch("https://api.ipify.org?format=json")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      callback(data.ip);
    })
    .catch(function(error) {
      console.error("Error fetching IP:", error);
      callback(null);
    });
}

function isAndroidWebViewOrSmartTV() {
  const userAgent = navigator.userAgent.toLowerCase();
  const isAndroid = /android/.test(userAgent);
  const isWebView = /(wv|webview)/.test(userAgent);
  const isSmartTV = /smart-tv|smarttv|appletv|googletv|hbbtv|netcast|viera|tizen|webos|sonydtv|firetv/.test(userAgent);
  const isMobile = /android|iphone|ipad|ipod|blackberry|bb|playbook|silk|opera mini|windows phone|iemobile/.test(userAgent);
  const isLaptopOrPC = !isMobile && !isSmartTV && !isAndroid && !isWebView;

  if (isAndroid && isWebView) {
    return "Android WebView";
  }
  if (isSmartTV) {
    return "Smart TV";
  }
  if (isMobile) {
    return "Mobile Device";
  }
  if (isLaptopOrPC) {
    return "Laptop or PC";
  }
  return "Other";
}

const deviceType = isAndroidWebViewOrSmartTV();

window.onload = function() {
  if (deviceType === "Android WebView") {
    checkKeyValidation();
  } else {
    checkKeyValidation();
  }
  initializeActivationForm();
  initializeSettings();
};

const settings = {
  backgroundEnabled: true,
  animationsEnabled: true,
  confettiEnabled: true,
  bgAnimationEnabled: true
};

function initializeSettings() {
  const storedSettings = parseJson(localStorage.getItem("siteSettings"), null);
  if (storedSettings) {
    ["backgroundEnabled", "animationsEnabled", "confettiEnabled", "bgAnimationEnabled"].forEach(function(key) {
      if (typeof storedSettings[key] === "boolean") {
        settings[key] = storedSettings[key];
      }
    });
  }

  const backgroundToggle = document.getElementById("toggle-background");
  const animationToggle = document.getElementById("toggle-animations");
  const bgMotionToggle = document.getElementById("toggle-bg-motion");
  const confettiToggle = document.getElementById("toggle-confetti");

  if (backgroundToggle) {
    backgroundToggle.checked = settings.backgroundEnabled;
  }
  if (animationToggle) {
    animationToggle.checked = settings.animationsEnabled;
  }
  if (bgMotionToggle) {
    bgMotionToggle.checked = settings.bgAnimationEnabled;
  }
  if (confettiToggle) {
    confettiToggle.checked = settings.confettiEnabled;
  }

  applySettings();
}

function toggleSettingsPopup() {
  const popup = document.getElementById("settings-popup");
  if (popup) {
    popup.classList.toggle("hidden");
  }
}

function closeSettingsPopup() {
  const popup = document.getElementById("settings-popup");
  if (popup) {
    popup.classList.add("hidden");
  }
}

function toggleBackground() {
  const toggle = document.getElementById("toggle-background");
  settings.backgroundEnabled = !!(toggle && toggle.checked);
  localStorage.setItem("siteSettings", JSON.stringify(settings));
  applySettings();
  window.location.reload();
}

function toggleAnimations() {
  const toggle = document.getElementById("toggle-animations");
  settings.animationsEnabled = !!(toggle && toggle.checked);
  localStorage.setItem("siteSettings", JSON.stringify(settings));
  applySettings();
}

function toggleConfetti() {
  const toggle = document.getElementById("toggle-confetti");
  settings.confettiEnabled = !!(toggle && toggle.checked);
  localStorage.setItem("siteSettings", JSON.stringify(settings));
}

function toggleBgAnimations() {
  const toggle = document.getElementById("toggle-bg-motion");
  settings.bgAnimationEnabled = !!(toggle && toggle.checked);
  localStorage.setItem("siteSettings", JSON.stringify(settings));
  applySettings();
}

function applySettings() {
  if (!settings.backgroundEnabled) {
    document.body.style.backgroundImage = "none";
  }

  if (!settings.animationsEnabled) {
    document.body.classList.add("no-animations");
  } else {
    document.body.classList.remove("no-animations");
  }

  if (!settings.bgAnimationEnabled) {
    document.body.classList.add("no-bg-animations");
  } else {
    document.body.classList.remove("no-bg-animations");
  }
}

(function ensurePwaTags() {
  if (!document.head) return;
  if (!document.querySelector('link[rel="manifest"]')) {
    var link = document.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.webmanifest';
    document.head.appendChild(link);
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    var meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#1e3c72';
    document.head.appendChild(meta);
  }
})();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
}
