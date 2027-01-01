/* AliDevLabs AI Chat Assistant widget. Vanilla JS + Shadow DOM.
   Usage:
   <script src="widget.js" data-endpoint="https://.../chat"
           data-title="Ask us anything" data-accent="#560F9A"
           data-welcome="Hi, how can we help?"
           data-mascot="mascot.png" data-mascot-states="mascot-states/"></script>

   Mascot states (transparent WebM): idle loops, waking plays on hover/open,
   working plays while the assistant is thinking, celebrate plays when a lead
   is captured. States load lazily from data-mascot-states/<name>.js, or point
   data-mascot-idle / -waking / -working / -celebrate at hosted .webm files.
   Browsers without transparent WebM support keep the static mascot image.
*/
(function () {
  var script = document.currentScript;
  var endpoint = script.getAttribute("data-endpoint");
  if (!endpoint) return;
  var title = script.getAttribute("data-title") || "Chat with us";
  var accent = script.getAttribute("data-accent") || "#560F9A";
  var welcome = script.getAttribute("data-welcome") || "Hi, how can we help?";
  var mascot = script.getAttribute("data-mascot") || "";
  var mascotStates = script.getAttribute("data-mascot-states") || "";
  var tipText = script.getAttribute("data-tip") || "Questions? Ask me";
  var side = script.getAttribute("data-position") === "left" ? "left" : "right";
  var suggestions = (script.getAttribute("data-suggestions") || "").split("|").map(function(s){return s.trim();}).filter(Boolean);
  var messages = [];

  var host = document.createElement("div");
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    ".bubble{position:fixed;" + side + ":20px;bottom:20px;z-index:2147483000;width:56px;height:56px;border-radius:50%;border:0;background:" + accent + ";color:#fff;font-size:24px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.25)}" +
    ".bubble.mascot{width:112px;height:112px;bottom:22px;" + side + ":22px;border-radius:0;background:transparent;box-shadow:none;padding:0;transition:width .3s ease,height .3s ease,bottom .3s ease," + side + " .3s ease}" +
    ".bubble.mascot.open{width:88px;height:88px;bottom:16px;" + side + ":16px}" +
    ".bubble.mascot:focus-visible{outline:3px solid " + accent + ";outline-offset:4px;border-radius:24px}" +
    ".mascot-inner{display:block;width:100%;height:100%;position:relative;transform:rotate(var(--tilt,0deg));transition:transform .35s ease-out;filter:drop-shadow(0 12px 16px rgba(86,15,154,.35))}" +
    ".bubble.mascot:hover .mascot-inner{transform:rotate(var(--tilt,0deg)) scale(1.05)}" +
    ".mascot-inner img,.mascot-inner video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;user-select:none}" +
    ".mascot-inner video{opacity:0;transition:opacity .25s ease}" +
    ".mascot-inner video.ready{opacity:1}" +
    ".mascot-inner img{transition:opacity .25s ease}" +
    ".mascot-inner.playing img{opacity:0}" +
    ".tip{position:fixed;" + side + ":142px;bottom:92px;z-index:2147483000;background:#fff;color:#241033;padding:9px 13px;border-radius:16px;font:600 13px system-ui,sans-serif;box-shadow:0 8px 20px rgba(36,16,51,.2);opacity:0;transform:translateY(6px);transition:.35s;pointer-events:none;white-space:nowrap}" +
    ".tip.show{opacity:1;transform:none}" +
    ".panel{position:fixed;" + side + ":20px;bottom:116px;z-index:2147483000;width:min(360px,calc(100vw - 32px));height:min(500px,calc(100vh - 196px));display:none;flex-direction:column;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.28);font-family:system-ui,sans-serif}" +
    ".panel.open{display:flex}" +
    ".head{background:" + accent + ";color:#fff;padding:14px 16px;font-weight:700;font-size:16px}" +
    ".log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#F7F3FB}" +
    ".msg{max-width:85%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap}" +
    ".msg.user{align-self:flex-end;background:" + accent + ";color:#fff;border-bottom-right-radius:4px}" +
    ".msg.assistant{align-self:flex-start;background:#fff;color:#1a1a1a;border-bottom-left-radius:4px}" +
    ".row{display:flex;gap:8px;padding:10px;border-top:1px solid #e5e0ee;background:#fff}" +
    ".row input{flex:1;min-width:0;border:1px solid #d8cdea;border-radius:999px;padding:10px 14px;font-size:14px;outline:none}" +
    ".row button{border:0;border-radius:999px;padding:10px 16px;background:" + accent + ";color:#fff;font-weight:600;cursor:pointer}" +
    ".row button:disabled{opacity:.5;cursor:default}" +
    ".chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;background:#F7F3FB}" +
    ".chip{border:1px solid " + accent + ";color:" + accent + ";background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer}" +
    "@media (max-width:640px){.bubble.mascot{width:92px;height:92px;bottom:16px;" + side + ":14px}.bubble.mascot.open{width:72px;height:72px;bottom:12px;" + side + ":12px}.tip{" + side + ":112px;bottom:78px}.panel{" + side + ":12px;bottom:96px;height:min(520px,calc(100vh - 124px))}}" +
    "@media (prefers-reduced-motion:reduce){.bubble.mascot,.mascot-inner,.tip{transition:none}}" +
    "</style>" +
    '<div class="tip"></div>' +
    (mascot
      ? '<button class="bubble mascot" aria-label="Open chat" aria-expanded="false"><span class="mascot-inner"><img src="' + mascot + '" alt="" draggable="false"><video class="v1" muted loop playsinline preload="auto" aria-hidden="true"></video><video class="v2" muted playsinline preload="auto" aria-hidden="true"></video></span></button>'
      : '<button class="bubble" aria-label="Open chat" aria-expanded="false">&#128172;</button>') +
    '<div class="panel" role="dialog" aria-label="' + title + '">' +
    '<div class="head"></div>' +
    '<div class="log"></div>' +
    '<div class="chips"></div>' +
    '<form class="row"><input type="text" placeholder="Type your question..." autocomplete="off"><button type="submit">Send</button></form>' +
    "</div>";

  var bubble = root.querySelector(".bubble");
  var tip = root.querySelector(".tip");
  var panel = root.querySelector(".panel");
  var log = root.querySelector(".log");
  var form = root.querySelector("form");
  var input = root.querySelector("input");
  var sendBtn = root.querySelector("button[type=submit]");
  var greeted = false;
  tip.textContent = tipText;
  root.querySelector(".head").textContent = title;

  /* ---- Animated mascot states ---- */
  var inner = root.querySelector(".mascot-inner");
  var videos = inner ? Array.prototype.slice.call(inner.querySelectorAll("video")) : [];
  var activeVideo = null;
  var stateCache = {};
  var currentState = "";
  var pendingState = "";
  var stateToken = 0;
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ua = navigator.userAgent || "";
  var isSafari = /Safari/.test(ua) && !/Chrome|Chromium|Edg|OPR|CriOS|FxiOS/.test(ua);
  var isIOS = /iPhone|iPad|iPod/.test(ua);
  var canAnimate = !!(mascot && videos.length && !reducedMotion && !isSafari && !isIOS &&
    videos[0].canPlayType && videos[0].canPlayType('video/webm; codecs="vp9"') !== "");

  function loadStateRaw(name) {
    if (stateCache[name]) return stateCache[name];
    var direct = script.getAttribute("data-mascot-" + name);
    if (direct) {
      stateCache[name] = Promise.resolve(direct);
    } else if (mascotStates) {
      stateCache[name] = new Promise(function (resolve) {
        if (window.__aliMascotStates && window.__aliMascotStates[name]) {
          resolve(window.__aliMascotStates[name]);
          return;
        }
        var s = document.createElement("script");
        s.src = mascotStates.replace(/\/?$/, "/") + name + ".js";
        s.async = true;
        s.onload = function () {
          resolve((window.__aliMascotStates && window.__aliMascotStates[name]) || null);
        };
        s.onerror = function () { resolve(null); };
        document.head.appendChild(s);
      });
    } else {
      stateCache[name] = Promise.resolve(null);
    }
    return stateCache[name];
  }

  function loadState(name) {
    return loadStateRaw(name).then(function (src) {
      if (!src || src.indexOf("data:video/webm;base64,") !== 0) return src;
      if (!stateCache[name + ":blob"]) {
        try {
          var binary = atob(src.slice("data:video/webm;base64,".length));
          var bytes = new Uint8Array(binary.length);
          for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          stateCache[name + ":blob"] = URL.createObjectURL(new Blob([bytes], { type: "video/webm" }));
        } catch (e) {
          return src;
        }
      }
      return stateCache[name + ":blob"];
    });
  }

  function setState(name, loop) {
    if (!canAnimate) return;
    if (name === pendingState) return;
    if (name === currentState) {
      if (pendingState) { pendingState = ""; stateToken++; }
      return;
    }
    pendingState = name;
    var token = ++stateToken;
    loadState(name).then(function (src) {
      if (!src || token !== stateToken) {
        if (token === stateToken) pendingState = "";
        return;
      }
      var next = videos[0] === activeVideo ? videos[1] : videos[0];
      var previous = activeVideo;
      next.loop = !!loop;
      next.oncanplay = function () {
        if (token !== stateToken) return;
        next.oncanplay = null;
        try { next.currentTime = 0; } catch (e) {}
        next.classList.add("ready");
        inner.classList.add("playing");
        activeVideo = next;
        currentState = name;
        pendingState = "";
        var played = next.play();
        if (played && played.catch) played.catch(function () {});
        if (previous && previous !== next) {
          setTimeout(function () {
            if (activeVideo !== previous) {
              previous.classList.remove("ready");
              previous.pause();
            }
          }, 280);
        }
      };
      next.onerror = function () {
        if (token === stateToken) pendingState = "";
      };
      if (next.getAttribute("src") !== src) {
        next.src = src;
        var warm = next.play();
        if (warm && warm.catch) warm.catch(function () {});
      } else {
        next.currentTime = 0;
        if (next.readyState >= 3) next.oncanplay();
        else {
          var warm2 = next.play();
          if (warm2 && warm2.catch) warm2.catch(function () {});
        }
      }
    });
  }

  if (canAnimate) {
    videos.forEach(function (v) {
      v.addEventListener("ended", function () {
        if (v === activeVideo && !v.loop) {
          currentState = "";
          setState("idle", true);
        }
      });
    });
    document.addEventListener("visibilitychange", function () {
      if (!activeVideo) return;
      if (document.hidden) activeVideo.pause();
      else activeVideo.play().catch(function () {});
    });
    setState("idle", true);
    var preloadWaking = function () { loadState("waking"); };
    if (window.requestIdleCallback) requestIdleCallback(preloadWaking, { timeout: 3000 });
    else setTimeout(preloadWaking, 2500);
  }

  if (mascot) {
    setTimeout(function(){ if (!panel.classList.contains("open")) tip.classList.add("show"); }, 1200);
    setTimeout(function(){ tip.classList.remove("show"); }, 5600);
    var lastWake = 0;
    var hovering = false;
    window.__aliMascotWake = function () {
      var now = Date.now();
      if (now - lastWake < 60000) return false;
      lastWake = now;
      return true;
    };
    var wake = function () {
      hovering = true;
      tip.classList.add("show");
      if (!panel.classList.contains("open") && currentState === "idle" && window.__aliMascotWake()) setState("waking", false);
    };
    bubble.addEventListener("mouseenter", wake);
    bubble.addEventListener("focus", wake);
    bubble.addEventListener("mouseleave", function(){ hovering = false; tip.classList.remove("show"); });
    bubble.addEventListener("blur", function(){ hovering = false; tip.classList.remove("show"); });
    window.__aliMascotHovering = function () { return hovering; };

    if (window.matchMedia && window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
      var tiltQueued = false;
      document.addEventListener("mousemove", function (e) {
        if (tiltQueued) return;
        tiltQueued = true;
        requestAnimationFrame(function () {
          tiltQueued = false;
          var x = e.clientX / window.innerWidth - 0.5;
          inner.style.setProperty("--tilt", (x * 7).toFixed(2) + "deg");
        });
      }, { passive: true });
    }
  }

  function addMsg(role, text) {
    var el = document.createElement("div");
    el.className = "msg " + role;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  var chips = root.querySelector(".chips");
  function renderChips() {
    chips.innerHTML = "";
    suggestions.forEach(function (s) {
      var b = document.createElement("button");
      b.className = "chip"; b.type = "button"; b.textContent = s;
      b.addEventListener("click", function () { input.value = s; form.requestSubmit(); });
      chips.appendChild(b);
    });
  }

  bubble.addEventListener("click", function () {
    var open = panel.classList.toggle("open");
    bubble.classList.toggle("open", open);
    bubble.setAttribute("aria-expanded", open ? "true" : "false");
    bubble.setAttribute("aria-label", open ? "Close chat" : "Open chat");
    tip.classList.remove("show");
    if (open) {
      loadState("working");
      loadState("celebrate");
      if (currentState === "idle" && window.__aliMascotWake && window.__aliMascotWake()) setState("waking", false);
      if (!greeted) { addMsg("assistant", welcome); renderChips(); greeted = true; }
      input.focus();
    } else {
      if (currentState !== "working") setState("idle", true);
      if (window.__aliMascotHovering && window.__aliMascotHovering()) tip.classList.add("show");
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    chips.innerHTML = "";
    messages.push({ role: "user", content: text });
    addMsg("user", text);
    var typing = addMsg("assistant", "...");
    sendBtn.disabled = true;
    setState("working", true);
    fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: messages }),
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var reply = data.reply || "Sorry, something went wrong. Please try again.";
        typing.textContent = reply;
        messages.push({ role: "assistant", content: reply });
        if (data.leadCaptured) setState("celebrate", false);
        else setState("idle", true);
      })
      .catch(function () {
        typing.textContent = "Sorry, I could not connect. Please try again in a moment.";
        setState("idle", true);
      })
      .finally(function () { sendBtn.disabled = false; input.focus(); });
  });
})();
