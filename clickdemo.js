/* Click Demo 1.0: a clickable product demo from one file. No dependencies, no network calls.
   (c) 2026 Anvol, Inc. MIT license, see LICENSE.txt. */
(function (g) {
  "use strict";
  const PRO = false;
  const CREDIT = "https://anvolworks.com/kits/click-demo?from=badge"; // "from" lets the shop count sales that came from this link

  const CSS = `
:host{display:block;width:100%;min-width:0}
.cd{container:cd/inline-size;position:relative;text-align:left;letter-spacing:normal;text-transform:none;font-size:15px;line-height:1.5;font-weight:400;color:var(--cd-ink,#1f1e1b)}
:where(.cd,.cd *,.cd *::before,.cd *::after){box-sizing:border-box}
.cd .cd-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.cd .cd-frame{min-width:0;background:#fff;border:1px solid var(--cd-line,rgba(31,30,27,.14));border-radius:14px;overflow:hidden;box-shadow:0 1px 2px rgba(31,30,27,.06),0 12px 32px -18px rgba(31,30,27,.3)}
.cd .cd-bar{display:flex;align-items:center;gap:6px;height:36px;padding:0 12px;background:#f3f2ef;border-bottom:1px solid rgba(31,30,27,.09)}
.cd .cd-bar i{width:9px;height:9px;border-radius:50%;background:#d6d3cc}
.cd .cd-bar span{margin:0 auto;padding-right:39px;font-size:12px;color:#716d64;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cd .cd-stage{container-type:inline-size;position:relative;height:var(--cd-h);overflow:auto;overscroll-behavior:contain;scrollbar-width:none;cursor:default}
.cd .cd-screen{min-height:100%;display:flow-root;animation:cd-in .24s cubic-bezier(.22,1,.36,1)}
.cd .cd-screen.cd-flat{animation:none}
:where(.cd-screen) :where(button,input,textarea,select){font:inherit;color:inherit;margin:0}
:where(.cd-screen) :where(input,textarea):focus{outline:2px solid var(--cd-accent)}
.cd .cd-phone .cd-frame{width:100%;max-width:324px;margin:0 auto;border:9px solid #1b1a18;border-radius:44px;background:#1b1a18}
.cd .cd-phone .cd-bar{height:30px;justify-content:center;background:#fff;border:0;border-radius:35px 35px 0 0}
.cd .cd-phone .cd-bar::before{content:"";width:76px;height:18px;border-radius:9px;background:#1b1a18}
.cd .cd-phone .cd-bar i,.cd .cd-phone .cd-bar span{display:none}
.cd .cd-phone .cd-stage{background:#fff;border-radius:0 0 35px 35px}
.cd .cd-none .cd-bar{display:none}
.cd .cd-panel{display:flex;align-items:center;flex-wrap:wrap;gap:10px 20px;min-width:0}
.cd .cd-say{flex:1 1 260px;margin:0;min-height:3em;display:flex;align-items:center;font-size:16px;line-height:1.45;text-wrap:pretty}
.cd .cd-controls{display:flex;align-items:center;gap:6px;margin-left:auto}
.cd .cd-count{margin-right:8px;font-size:13px;font-variant-numeric:tabular-nums;color:#716d64;white-space:nowrap}
.cd button.cd-btn{display:grid;place-items:center;width:44px;height:44px;margin:0;padding:0;border:1px solid var(--cd-line,rgba(31,30,27,.14));border-radius:10px;background:var(--cd-bg,#fff);color:inherit;cursor:pointer;transition:background-color .15s}
.cd button.cd-btn:hover{background:#f0eee9}
.cd button.cd-btn[aria-disabled="true"]{opacity:.35;cursor:default}
.cd .cd-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cd a.cd-cta{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:10px;background:var(--cd-accent);color:#fff;font-weight:600;text-decoration:none;white-space:nowrap}
.cd a.cd-cta[hidden]{display:none}
.cd .cd-target{cursor:pointer;outline:2px solid var(--cd-accent);outline-offset:3px;animation:cd-ring 1.8s ease-out infinite}
.cd .cd-target:focus-visible{outline-width:3px;outline-offset:4px}
.cd .cd-btn:focus-visible,.cd a:focus-visible{outline:2px solid var(--cd-accent);outline-offset:2px}
.cd .cd-nudge{animation:cd-nudge .5s ease-out}
.cd .cd-cursor{position:absolute;z-index:9;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(31,30,27,.32);border:2px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.3);pointer-events:none;opacity:0;transition:translate .5s cubic-bezier(.22,1,.36,1),scale .18s,opacity .2s}
.cd .cd-cursor.cd-on{opacity:1}
.cd .cd-cursor.cd-press{scale:.65}
.cd .cd-foot{display:flex;justify-content:flex-end;margin-top:6px}
.cd a.cd-credit{display:inline-block;padding:5px 0;font-size:12px;color:#716d64;text-decoration:underline;text-underline-offset:3px}
:where(.cd-spot){position:absolute;padding:0;border:0;border-radius:6px;background:transparent}
:where(.cd-shot){position:relative}
:where(.cd-shot) img{display:block;width:100%;height:auto}
.cd .cd-narrow{display:none}
.cd .cd-error{margin:0;padding:24px;color:#8c2f21;font-size:14px}
@container (max-width:600px){.cd .cd-wide{display:none}.cd .cd-narrow{display:block}}
@container cd (max-width:600px){.cd .cd-stage{height:var(--cd-hn)}.cd .cd-say{flex-basis:100%}.cd .cd-controls{width:100%}.cd .cd-count{margin-right:auto;order:-1}}
@container cd (min-width:680px){.cd .cd-wrap.cd-phone{grid-template-columns:324px minmax(0,1fr);gap:40px;align-items:center}.cd .cd-phone .cd-panel{flex-direction:column;align-items:flex-start;gap:20px}.cd .cd-phone .cd-say{flex:none;font-size:22px;line-height:1.35;min-height:4.1em;align-items:flex-end}.cd .cd-phone .cd-controls{margin-left:0;flex-wrap:wrap}}
@keyframes cd-in{from{opacity:0;transform:translateY(6px)}}
@keyframes cd-ring{0%{box-shadow:0 0 0 3px color-mix(in srgb,var(--cd-accent) 40%,transparent)}70%,100%{box-shadow:0 0 0 12px transparent}}
@keyframes cd-nudge{30%{scale:1.08}}
@media(prefers-reduced-motion:reduce){.cd *{animation:none!important;transition:none!important}}
`;

  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const BACK = icon("M15 5l-7 7 7 7"), NEXT = icon("M9 5l7 7-7 7"), PLAY = icon("M8 5.5l11 6.5-11 6.5z"),
    PAUSE = icon("M9 5v14M15 5v14"), AGAIN = icon("M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5");
  const quoted = (s) => String(s).replace(/["\\]/g, "\\$&");
  const isField = (el) => el.tagName === "INPUT" || el.tagName === "TEXTAREA";
  const put = (el, text) => { if (isField(el)) el.value = text; else el.textContent = text; };

  function ClickDemo(where, config) {
    const host = typeof where === "string" ? document.querySelector(where) : where;
    if (!host) { console.warn(`ClickDemo: nothing on the page matches ${where}`); return null; }
    if (host.__clickDemo) host.__clickDemo.destroy();
    const screens = (config && config.screens) || {};
    const list = (config && Array.isArray(config.steps)) ? config.steps : [];
    if (!list.length || !Object.keys(screens).length) {
      console.warn("ClickDemo: the demo needs `screens` and at least one step in `steps`");
      if (!host.childNodes.length) host.textContent = "Click Demo: this demo has no screens or steps.";
      return null;
    }
    let root;
    try { root = host.shadowRoot || host.attachShadow({ mode: "open" }); }
    catch { console.warn("ClickDemo: put the demo in a <div>"); return null; }

    // A step without a screen stays on the screen before it.
    let last = Object.keys(screens)[0];
    const steps = list.map((s) => ({ ...s, screen: (last = s.screen ?? last) }));
    const n = steps.length, problems = [], probe = document.createElement("template");
    steps.forEach((s, k) => {
      if (!(s.screen in screens)) return problems.push(`step ${k + 1}: there is no screen called "${s.screen}"`);
      probe.innerHTML = screens[s.screen];
      if (s.tap && !probe.content.querySelector(`[data-tap="${quoted(s.tap)}"]`)) problems.push(`step ${k + 1}: screen "${s.screen}" has nothing with data-tap="${s.tap}"`);
      if (s.type && !s.tap) problems.push(`step ${k + 1}: "type" also needs "tap"`);
    });
    problems.forEach((p) => console.warn("ClickDemo: " + p));

    const frame = ["phone", "none"].includes(config.frame) ? config.frame : "browser";
    const height = config.height || (frame === "phone" ? 560 : 440);
    const narrow = config.phoneHeight || (frame === "phone" ? 540 : 500);

    root.innerHTML = `<style>${CSS}</style><style></style>
<div class="cd" role="group">
 <div class="cd-wrap cd-${frame}">
  <div class="cd-frame"><div class="cd-bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>
   <div class="cd-stage"><div class="cd-screen"></div><span class="cd-cursor" aria-hidden="true"></span></div></div>
  <div class="cd-panel"><p class="cd-say"></p><div class="cd-controls">
   <span class="cd-count"></span>
   <button type="button" class="cd-btn cd-back" aria-label="Previous step">${BACK}</button>
   <button type="button" class="cd-btn cd-next"></button>
   <button type="button" class="cd-btn cd-play"></button>
   <a class="cd-cta" hidden></a>
  </div></div>
 </div>${PRO ? "" : `<div class="cd-foot"><a class="cd-credit" href="${CREDIT}" target="_blank" rel="noopener nofollow">Made with Click Demo by Anvol Works</a></div>`}
</div>`;
    const $ = (sel) => root.querySelector(sel);
    root.querySelectorAll("style")[1].textContent = config.css || "";
    const box = $(".cd"), stage = $(".cd-stage"), screen = $(".cd-screen"), cursor = $(".cd-cursor"),
      say = $(".cd-say"), count = $(".cd-count"), back = $(".cd-back"), next = $(".cd-next"), play = $(".cd-play"), cta = $(".cd-cta");
    box.setAttribute("aria-label", config.title || "Product demo");
    box.style.setProperty("--cd-accent", config.accent || "#1d5fd1");
    box.style.setProperty("--cd-h", height + "px");
    box.style.setProperty("--cd-hn", narrow + "px");
    $(".cd-bar span").textContent = config.url || "yourapp.com";

    const still = g.matchMedia("(prefers-reduced-motion: reduce)");
    let i = 0, drawn = null, typing = null, timer = 0, resume = 0, seen = false,
      wanted = config.autoplay !== false && !still.matches, // the Play / Pause button
      held = false; // someone is using it right now

    const find = (name) => {
      const all = [...screen.querySelectorAll(`[data-tap="${quoted(name)}"]`)];
      return all.find((el) => el.getClientRects().length) || all[0] || null;
    };
    const target = () => (steps[i].tap ? find(steps[i].tap) : null);
    const playing = () => wanted && !held;

    function mark() {
      screen.querySelectorAll(".cd-target").forEach((el) => el.classList.remove("cd-target"));
      // The made-up buttons and fields of your screens are not tab stops. Only the one to press is.
      screen.querySelectorAll("a,button,input,select,textarea,summary,[tabindex]").forEach((el) => {
        el.tabIndex = -1;
        if (isField(el)) el.readOnly = true; // keeps the phone keyboard closed
      });
      const el = target();
      if (!el) return;
      el.classList.add("cd-target");
      el.tabIndex = 0;
      if (!/^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) el.setAttribute("role", "button");
    }

    function reveal(el) {
      const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
      if (a.top < b.top + 8 || a.bottom > b.bottom - 8) stage.scrollTop += a.top - b.top - (b.height - a.height) / 2;
    }

    function paint() {
      play.innerHTML = playing() ? PAUSE : PLAY;
      play.setAttribute("aria-label", playing() ? "Pause the demo" : "Play the demo");
      if (!playing()) cursor.classList.remove("cd-on", "cd-press");
    }

    function draw(fresh) {
      const s = steps[i];
      if (fresh || s.screen !== drawn) {
        screen.classList.toggle("cd-flat", s.screen === drawn);
        screen.innerHTML = s.screen in screens ? screens[s.screen] : `<p class="cd-error"></p>`;
        if (!(s.screen in screens)) $(".cd-error").textContent = `This screen is missing: "${s.screen}". Press Next to go on.`;
        if (s.screen !== drawn) { stage.scrollTop = 0; screen.style.animation = "none"; void screen.offsetWidth; screen.style.animation = ""; }
        drawn = s.screen;
      }
      for (let k = 0; k < i; k++) if (steps[k].screen === drawn && steps[k].type && find(steps[k].tap)) put(find(steps[k].tap), steps[k].type);
      mark();
      say.textContent = s.say || "";
      count.textContent = `${i + 1} of ${n}`;
      back.setAttribute("aria-disabled", String(i === 0));
      const end = i === n - 1;
      next.innerHTML = end ? AGAIN : NEXT;
      next.setAttribute("aria-label", end ? "Start again" : "Next step");
      cta.hidden = !s.cta;
      if (s.cta) { cta.textContent = s.cta.label; cta.setAttribute("href", s.cta.href || "#"); }
      const el = target();
      if (el) reveal(el);
    }

    function stopTyping() {
      if (!typing) return false;
      clearTimeout(typing.timer);
      typing = null;
      return true;
    }

    function go(k, by) {
      const cut = stopTyping(), goingBack = k < i || cut;
      i = Math.max(0, Math.min(n - 1, k));
      cursor.classList.remove("cd-press");
      say.setAttribute("aria-live", by === "auto" ? "off" : "polite");
      draw(goingBack);
      // Keyboard users keep their place: focus moves to the next thing to press.
      if (by === "key") (target() || next).focus({ preventScroll: true });
      host.dispatchEvent(new CustomEvent("clickdemo", { bubbles: true, composed: true, detail: { step: i + 1, of: n, by: by === "auto" ? "auto" : by ? "visitor" : "code" } }));
      schedule();
    }

    // The thing to press was pressed: type into it first if the step says so.
    function act(by) {
      if (typing) return;
      const s = steps[i], el = target(), to = (i + 1) % n;
      if (!s.type || !el || still.matches) { if (s.type && el) put(el, s.type); return go(to, by); }
      let c = 0;
      typing = { by };
      const key = () => {
        put(el, s.type.slice(0, ++c));
        if (c < s.type.length) typing.timer = setTimeout(key, Math.min(70, 800 / s.type.length));
        else typing.timer = setTimeout(() => { typing = null; go(to, by); }, 350);
      };
      key();
    }

    function schedule() {
      clearTimeout(timer);
      if (!playing() || !seen || document.hidden || !host.isConnected || typing) return;
      const s = steps[i];
      const wait = s.wait || config.interval || Math.max(2200, 1200 + (s.say || "").length * 45);
      timer = setTimeout(() => {
        const el = target();
        if (!el) return go((i + 1) % n, "auto");
        reveal(el);
        const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
        cursor.style.translate = `${a.left - b.left + stage.scrollLeft + Math.min(a.width / 2, 120)}px ${a.top - b.top + stage.scrollTop + a.height / 2}px`;
        cursor.classList.add("cd-on");
        timer = setTimeout(() => {
          cursor.classList.add("cd-press");
          timer = setTimeout(() => act("auto"), 200);
        }, 600);
      }, wait);
    }

    // Someone touched it: stop playing, and start again only after they have left it alone.
    function hold() {
      held = true;
      clearTimeout(timer);
      clearTimeout(resume);
      if (typing && typing.by === "auto") { stopTyping(); draw(true); }
      paint();
      const after = config.resumeAfter ?? 15000;
      const wake = () => {
        if (root.activeElement && root.activeElement.matches(":focus-visible")) return void (resume = setTimeout(wake, after));
        held = false;
        paint();
        schedule();
      };
      if (after) resume = setTimeout(wake, after);
    }

    const listen = new AbortController(), on = (el, type, fn, capture) => el.addEventListener(type, fn, { signal: listen.signal, capture });
    // pointerup, not pointerdown: a finger that scrolls the page across the demo has not used it.
    for (const type of ["pointerup", "keydown", "focusin"]) on(root, type, (e) => { if (!play.contains(e.target)) hold(); }, true);
    on(root, "keydown", (e) => { if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault(); }); // a held key does not run through the steps
    on(stage, "submit", (e) => e.preventDefault());
    on(stage, "click", (e) => {
      e.preventDefault(); // nothing in a made-up screen leaves your page
      if (e.detail > 1) return; // the second click of a double click
      const name = steps[i].tap;
      if (name && e.target.closest(`[data-tap="${quoted(name)}"]`)) return act(e.detail === 0 ? "key" : "user");
      const el = target();
      if (!el) return;
      reveal(el);
      el.classList.remove("cd-nudge");
      void el.offsetWidth;
      el.classList.add("cd-nudge");
      setTimeout(() => el.classList.remove("cd-nudge"), 500);
    });
    on(stage, "keydown", (e) => {
      const el = e.target;
      if (e.repeat || (e.key !== "Enter" && e.key !== " ") || el.tagName === "BUTTON" || (el.tagName === "A" && el.hasAttribute("href") && e.key === "Enter")) return;
      if (el.classList.contains("cd-target")) { e.preventDefault(); act("key"); }
    });
    on(back, "click", (e) => { if (i > 0) go(i - 1, e.detail === 0 ? "button" : "user"); });
    on(next, "click", (e) => go((i + 1) % n, e.detail === 0 ? "button" : "user"));
    on(play, "click", () => {
      if (playing()) wanted = false;
      else { wanted = true; held = false; clearTimeout(resume); }
      paint();
      schedule();
    });
    on(document, "visibilitychange", schedule);

    const watch = new IntersectionObserver((entries) => { seen = entries[entries.length - 1].intersectionRatio >= 0.35; schedule(); }, { threshold: 0.35 });
    watch.observe(box);
    // Turning the phone or resizing can swap the wide and narrow layouts.
    const sized = new ResizeObserver(() => { if (!typing) mark(); });
    sized.observe(stage);

    const api = {
      problems,
      get step() { return i + 1; },
      go: (k) => go(k - 1),
      next: () => go((i + 1) % n),
      play: () => { wanted = true; held = false; clearTimeout(resume); paint(); schedule(); },
      pause: () => { wanted = false; paint(); schedule(); },
      destroy() {
        clearTimeout(timer);
        clearTimeout(resume);
        stopTyping();
        listen.abort();
        watch.disconnect();
        sized.disconnect();
        root.innerHTML = "";
        delete host.__clickDemo;
      },
    };
    host.__clickDemo = api;
    draw(true);
    paint();
    return api;
  }

  g.ClickDemo = ClickDemo;
})(globalThis);
