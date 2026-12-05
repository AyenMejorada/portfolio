/* Microsoft Clarity, loaded only after the visitor says yes.
   Setup: create a project at https://clarity.microsoft.com, then paste its
   Project ID between the quotes below. While it's empty, nothing happens. */
(function () {
  var PROJECT_ID = "zo3trhpyxk";

  var HOSTS = ["ayenmejorada.me", "www.ayenmejorada.me"]; /* no local test visits */
  var KEY = "analytics-consent"; /* "yes" or "no" */

  if (!PROJECT_ID || HOSTS.indexOf(location.hostname) < 0) return;
  if (navigator.globalPrivacyControl) return; /* browser already said no */

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }
  function save(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    /* analytics only, never ads */
    window.clarity("consentv2", {
      ad_Storage: "denied",
      analytics_Storage: "granted",
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.clarity.ms/tag/" + PROJECT_ID;
    document.head.appendChild(s);
  }

  function forget() {
    if (loaded) {
      window.clarity("consentv2", {
        ad_Storage: "denied",
        analytics_Storage: "denied",
      });
    }
    ["_clck", "_clsk"].forEach(function (name) {
      var gone = name + "=; max-age=0; path=/";
      document.cookie = gone;
      document.cookie = gone + "; domain=.ayenmejorada.me";
    });
    /* a reload is the sure way to stop a script that is already running */
    if (loaded) location.reload();
  }

  var css = document.createElement("style");
  css.textContent =
    ".consent{position:fixed;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));" +
    "max-width:380px;margin:0 auto;z-index:8000;padding:16px 18px;border-radius:16px;background:#fff;" +
    "color:#1d1d1f;box-shadow:0 12px 40px rgba(0,0,0,.22);font:14px/1.45 -apple-system,BlinkMacSystemFont," +
    "'Inter Tight',system-ui,sans-serif;text-align:left}" +
    ".consent p{margin:0 0 12px}.consent a{color:inherit;text-decoration:underline}" +
    ".consent div{display:flex;gap:8px}.consent button{flex:1;padding:10px;border:1px solid #1d1d1f;" +
    "border-radius:99px;background:#fff;color:#1d1d1f;font-family:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer}" +
    ".consent-open{display:inline-block;margin-top:8px;padding:4px;border:0;background:none;color:inherit;" +
    "font:inherit;font-size:13px;text-decoration:underline;cursor:pointer}";
  document.head.appendChild(css);

  var box = null;
  function ask() {
    if (box) return;
    box = document.createElement("section");
    box.className = "consent";
    box.setAttribute("aria-label", "Analytics choice");
    box.innerHTML =
      "<p>May I use Microsoft Clarity to see how visitors use this site? It records " +
      "clicks, scrolling and page views, and sets cookies. " +
      '<a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener">' +
      "Microsoft’s privacy statement</a></p>" +
      '<div><button type="button" data-v="no">No thanks</button>' +
      '<button type="button" data-v="yes">Allow</button></div>';
    box.addEventListener("click", function (e) {
      e.stopPropagation();
      var v = e.target.getAttribute("data-v");
      if (!v) return;
      save(v);
      box.remove();
      box = null;
      if (v === "yes") load();
      else forget();
    });
    document.body.appendChild(box);
  }

  /* lets visitors change their mind later */
  var foot = document.querySelector(".foot, .fine");
  if (foot) {
    var again = document.createElement("button");
    again.type = "button";
    again.className = "consent-open";
    again.textContent = "Analytics choice";
    again.addEventListener("click", function (e) {
      e.stopPropagation();
      ask();
    });
    foot.appendChild(again);
  }

  var choice = read();
  if (choice === "yes") load();
  else if (choice !== "no") ask();
})();
