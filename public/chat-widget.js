/* AliDevLabs AI Chat Assistant widget. Vanilla JS + Shadow DOM.
   Usage:
   <script src="widget.js" data-endpoint="https://.../chat"
           data-title="Ask us anything" data-accent="#560F9A"
           data-welcome="Hi, how can we help?"></script>
*/
(function () {
  var script = document.currentScript;
  var endpoint = script.getAttribute("data-endpoint");
  if (!endpoint) return;
  var title = script.getAttribute("data-title") || "Chat with us";
  var accent = script.getAttribute("data-accent") || "#560F9A";
  var welcome = script.getAttribute("data-welcome") || "Hi, how can we help?";
  var mascot = script.getAttribute("data-mascot") || "";
  var suggestions = (script.getAttribute("data-suggestions") || "").split("|").map(function(s){return s.trim();}).filter(Boolean);
  var messages = [];

  var host = document.createElement("div");
  document.body.appendChild(host);
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML =
    "<style>" +
    ":host{all:initial}" +
    ".bubble{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:56px;height:56px;border-radius:50%;border:0;background:" + accent + ";color:#fff;font-size:24px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.25)}" +
    ".bubble.mascot{width:104px;height:104px;bottom:28px;right:24px;border-radius:0;background:transparent;box-shadow:none;padding:0;transition:transform .25s ease-out}" +
    ".bubble.mascot img{width:100%;height:100%;object-fit:contain;animation:bob 2.8s ease-in-out infinite;filter:drop-shadow(0 10px 14px rgba(86,15,154,.35))}" +
    "@keyframes bob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-7px) rotate(1deg)}}" +
    ".tip{position:fixed;right:136px;bottom:86px;z-index:2147483000;background:#fff;color:#241033;padding:9px 13px;border-radius:16px;font:600 13px system-ui,sans-serif;box-shadow:0 8px 20px rgba(36,16,51,.2);opacity:0;transform:translateY(6px);transition:.35s;pointer-events:none;white-space:nowrap}" +
    ".tip.show{opacity:1;transform:none}" +
    ".panel{position:fixed;right:20px;bottom:88px;z-index:2147483000;width:min(360px,calc(100vw - 32px));height:min(520px,calc(100vh - 120px));display:none;flex-direction:column;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.28);font-family:system-ui,sans-serif}" +
    ".panel.open{display:flex}" +
    ".head{background:" + accent + ";color:#fff;padding:14px 16px;font-weight:700;font-size:16px}" +
    ".log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#F7F3FB}" +
    ".msg{max-width:85%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap}" +
    ".msg.user{align-self:flex-end;background:" + accent + ";color:#fff;border-bottom-right-radius:4px}" +
    ".msg.assistant{align-self:flex-start;background:#fff;color:#1a1a1a;border-bottom-left-radius:4px}" +
    ".row{display:flex;gap:8px;padding:10px;border-top:1px solid #e5e0ee;background:#fff}" +
    ".row input{flex:1;border:1px solid #d8cdea;border-radius:999px;padding:10px 14px;font-size:14px;outline:none}" +
    ".row button{border:0;border-radius:999px;padding:10px 16px;background:" + accent + ";color:#fff;font-weight:600;cursor:pointer}" +
    ".row button:disabled{opacity:.5;cursor:default}" +
    ".chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;background:#F7F3FB}" +
    ".chip{border:1px solid " + accent + ";color:" + accent + ";background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer}" +
    "</style>" +
    '<div class="tip">Sawal hai? Main madad karta hoon</div>' +
    (mascot ? '<button class="bubble mascot" aria-label="Open chat"><img src="' + mascot + '" alt=""></button>' : '<button class="bubble" aria-label="Open chat">&#128172;</button>') +
    '<div class="panel" role="dialog" aria-label="' + title + '">' +
    '<div class="head">' + title + "</div>" +
    '<div class="log"></div>' +
    '<div class="chips"></div>' +
    '<form class="row"><input type="text" placeholder="Type your question..." autocomplete="off"><button type="submit">Send</button></form>' +
    "</div>";

  var bubble = root.querySelector(".bubble");
  var tip = root.querySelector(".tip");
  if (mascot) { setTimeout(function(){tip.classList.add("show");},1200); setTimeout(function(){tip.classList.remove("show");},5600); bubble.addEventListener("mouseenter",function(){tip.classList.add("show");}); bubble.addEventListener("mouseleave",function(){tip.classList.remove("show");});
    document.addEventListener("mousemove",function(e){var x=(e.clientX/window.innerWidth-.5)*28,y=(e.clientY/window.innerHeight-.5)*14;bubble.style.transform="translate("+x+"px,"+y+"px) rotate("+x*.7+"deg)";});
    setInterval(function(){bubble.style.scale="1.06 .88";setTimeout(function(){bubble.style.scale="1 1";},140);},4200); }
  var panel = root.querySelector(".panel");
  var log = root.querySelector(".log");
  var form = root.querySelector("form");
  var input = root.querySelector("input");
  var sendBtn = root.querySelector("button[type=submit]");
  var greeted = false;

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
    panel.classList.toggle("open"); tip.classList.remove("show");
    if (panel.classList.contains("open")) {
      if (!greeted) { addMsg("assistant", welcome); renderChips(); greeted = true; }
      input.focus();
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
      })
      .catch(function () {
        typing.textContent = "Sorry, I could not connect. Please try again in a moment.";
      })
      .finally(function () { sendBtn.disabled = false; input.focus(); });
  });
})();
