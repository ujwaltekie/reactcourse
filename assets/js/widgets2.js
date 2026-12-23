/* ===== Interactive widgets for Lecture 2 (uses helpers from widgets.js) ===== */
document.addEventListener("DOMContentLoaded", () => {
  mainWidget(); bootWidget(); reconWidget(); stateWidget(); anatomyWidget(); eventWidget(); counter2Widget();
});

/* main.jsx explainer */
function mainWidget(){
  const root = $("#w-main"); if(!root) return;
  const L = [
    ["import { StrictMode } from 'react';","Brings in <b>StrictMode</b>, an optional helper that checks for possible problems while you develop. It shows nothing on screen."],
    ["import { createRoot } from 'react-dom/client';","Brings in <b>createRoot</b> from React DOM — the tool that connects React to the browser page."],
    ["import App from './App.jsx';","Brings in your <b>App</b> component. This works because App.jsx says <code>export default App</code>."],
    ["import './index.css';","Includes your global CSS styles in the app."],
    ["",""],
    ["createRoot(document.getElementById('root')).render(","Three jobs in one line: <b>1)</b> find the <code>root</code> div, <b>2)</b> create a React root connected to it, <b>3)</b> call <code>render()</code> to display what comes next."],
    ["  <StrictMode>","Wraps the app in the development helper. Invisible to the user."],
    ["    <App />","Your <b>App</b> component. The whole application starts from here."],
    ["  </StrictMode>","Closes the StrictMode wrapper."],
    [");","Ends the <code>render()</code> call."]
  ];
  const code = $("#mj-code"), info = $("#mj-info");
  L.forEach(([c,i],idx) => {
    if(!c){ code.appendChild(document.createElement("br")); return; }
    const b = document.createElement("button"); b.className = "ln"; b.textContent = c;
    b.onclick = () => { $$(".ln",code).forEach(x=>x.classList.remove("on")); b.classList.add("on"); info.innerHTML = i; };
    code.appendChild(b);
  });
  $$(".ln",code)[5].click();
}

/* start-up sequence */
function bootWidget(){
  const root = $("#w-boot"); if(!root) return;
  const steps = [
    {t:"Browser loads index.html", x:"Just like any website, the browser starts with the HTML page. It contains an <b>empty</b> root div.", c:'<div id="root"></div>',
     s:()=>`<div class="sample" style="border-style:dashed;text-align:center;color:var(--muted)">&lt;div id="root"&gt; — empty</div>`},
    {t:"Loads main.jsx", x:"The script tag tells the browser to load the entry file <code>main.jsx</code>.", c:'<script type="module" src="/src/main.jsx"></script>',
     s:()=>`<div class="sample" style="border-style:dashed;text-align:center;color:var(--muted)">root — still empty</div><div class="stat" style="margin-top:8px">⬇ loading main.jsx…</div>`},
    {t:"Loads the imports", x:"main.jsx imports what it needs. Vite finds all the files and packages for us.", c:"import { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\nimport './index.css';",
     s:()=>`<div class="sample" style="border-style:dashed;text-align:center;color:var(--muted)">root — still empty</div><div style="margin-top:8px"><span class="stat">React</span> <span class="stat">React DOM</span> <span class="stat">App</span> <span class="stat">CSS</span></div>`},
    {t:"Creates the React root", x:"<code>createRoot()</code> plugs React into the element with id <code>root</code>.", c:"createRoot(document.getElementById('root'))",
     s:()=>`<div class="sample" style="border:2px solid var(--mint-2);background:var(--mint);text-align:center">🔌 root — React is connected</div>`},
    {t:"Renders the App component", x:"<code>.render(&lt;App /&gt;)</code> hands <b>App</b> to React, which starts building the component tree.", c:".render(<App />)",
     s:()=>`<div class="sample" style="background:var(--mint)"><b>&lt;App /&gt;</b> rendering…</div>`},
    {t:"Renders the child components", x:"App returns Header, StudentCard and Footer, so React renders those too.", c:"<div>\n  <Header />\n  <StudentCard />\n  <Footer />\n</div>",
     s:()=>`<div class="sample" style="background:var(--mint)"><b>&lt;App /&gt;</b><div class="sample" style="background:var(--peach)">&lt;Header /&gt;</div><div class="sample" style="background:var(--pink)">&lt;StudentCard /&gt;</div><div class="sample" style="background:var(--sky)">&lt;Footer /&gt;</div></div>`},
    {t:"The UI appears!", x:"React DOM updates the browser's DOM and the user sees the finished page. 🎉", c:"// the DOM now contains the real page",
     s:()=>`<div class="browser" style="box-shadow:none"><header style="padding:8px 14px;font-size:1rem">My Website</header><div style="padding:12px 14px"><b>Welcome, Alex!</b></div><footer style="padding:8px">Thank you for visiting!</footer></div>`}
  ];
  const bar = $("#boot-steps"); let cur = 0, timer = null;
  steps.forEach((s,i) => { const b = document.createElement("button"); b.className = "pill"; b.textContent = (i+1); b.onclick = () => { stop(); go(i); }; bar.appendChild(b); });
  function go(i){
    cur = Math.max(0, Math.min(steps.length-1, i)); const s = steps[cur];
    $("#boot-screen").innerHTML = s.s(); $("#boot-title").textContent = `Step ${cur+1} of ${steps.length} · ${s.t}`;
    $("#boot-text").innerHTML = s.x; $("#boot-code").textContent = s.c;
    $$(".pill",bar).forEach((b,k)=>b.classList.toggle("mint",k===cur));
    flash($("#boot-screen").firstElementChild);
  }
  function stop(){ clearInterval(timer); timer = null; $("#boot-play").textContent = "▶ Play all"; }
  $("#boot-prev").onclick = () => { stop(); go(cur-1); };
  $("#boot-next").onclick = () => { stop(); go(cur+1); };
  $("#boot-play").onclick = () => { if(timer){ stop(); return; } go(0); $("#boot-play").textContent = "⏸ Pause";
    timer = setInterval(() => { if(cur >= steps.length-1) stop(); else go(cur+1); }, 1800); };
  go(0);
}

/* reconciliation */
function reconWidget(){
  const root = $("#w-recon"); if(!root) return;
  let st = {Name:"Alex", Age:"14", City:"Dubai"};
  const draw = () => { $("#rc-screen").innerHTML = Object.entries(st).map(([k,v]) => `<div class="sample" data-k="${k}">${k}: <b>${esc(v)}</b></div>`).join(""); };
  draw();
  $("#rc-go").onclick = () => {
    const next = {...st, Age: String($("#rc-age").value)};
    const diff = Object.keys(st).filter(k => st[k] !== next[k]);
    const lines = [`1️⃣ New virtual copy built`, `2️⃣ Compared old vs new`];
    if(diff.length){ lines.push(`3️⃣ Difference found: <b>${diff.join(", ")}</b> (${st[diff[0]]} → ${next[diff[0]]})`, `4️⃣ Real DOM updated: <b>${diff.length} of 3</b> lines. Name and City untouched ✅`); }
    else lines.push(`3️⃣ No differences → <b>nothing</b> in the DOM is touched`);
    $("#rc-log").innerHTML = lines.join("<br>");
    st = next; draw(); diff.forEach(k => flash($(`[data-k="${k}"]`, $("#rc-screen"))));
  };
}

/* variable vs state */
function stateWidget(){
  const root = $("#w-state"); if(!root) return;
  let v = 0, s = 0;
  $("#sv-btn").onclick = () => { v++; $("#sv-inside").textContent = v; flash($("#sv-inside"));
    $("#sv-log").innerHTML = `› count is now ${v} inside the code<br>› but nobody told React… the screen still says <b>${$("#sv-screen").textContent}</b> 😕`; };
  $("#st-btn").onclick = () => { s++; $("#st-inside").textContent = s; $("#st-screen").textContent = s; flash($("#st-screen"));
    $("#st-log").innerHTML = `› setCount(${s}) called<br>› React re-rendered → screen shows <b>${s}</b> ✅`; };
}

/* useState anatomy */
function anatomyWidget(){
  const root = $("#w-anatomy"); if(!root) return;
  const I = {
    count:"<b>count</b> — the <i>current value</i> of the state. Use it to show something on screen, like <code>{count}</code>.",
    setCount:"<b>setCount</b> — the <i>setter function</i>. Call it to change the value: <code>setCount(count + 1)</code>. The name is up to you, but the pattern is <code>setSomething</code>.",
    useState:"<b>useState</b> — a <i>Hook</i> from React. It creates a piece of memory for the component. Remember to <code>import { useState } from 'react'</code>.",
    init:"<b>0</b> — the <i>initial value</i>. The very first time the component renders, <code>count</code> is 0. It can also be text (<code>\"Hello\"</code>), true/false, a list…"
  };
  $$(".part",root).forEach(b => b.onclick = () => { $$(".part",root).forEach(x=>x.classList.remove("on")); b.classList.add("on"); $("#an-info").innerHTML = I[b.dataset.p]; });
  $$(".part",root)[0].click();
}

/* sayHello vs sayHello() */
function eventWidget(){
  const root = $("#w-event"); if(!root) return;
  const ok = $("#ev-ok-log"), bad = $("#ev-bad-log");
  const add = (el,t) => { el.innerHTML = `› ${t}<br>` + el.innerHTML; };
  const render = () => { add(ok,"render: sayHello handed to the button (not run)"); add(bad,"render: <b>sayHello() ran NOW</b> 😱 alert('Hello Student!') during render"); flash(bad); };
  $("#ev-ok").onclick = () => { add(ok,"clicked → sayHello() runs → alert('Hello Student!') ✅"); flash(ok); };
  $("#ev-bad").onclick = () => { add(bad,"clicked → nothing! The button got the <i>result</i> of sayHello(), not the function"); flash(bad); };
  $("#ev-render").onclick = render; render();
}

/* counter lab */
function counter2Widget(){
  const root = $("#w-counter2"); if(!root) return;
  let c = 0, renders = 1;
  $("#c2-code").innerHTML =
`const [count, setCount] = useState(0);

<span data-l="inc">onClick={() => setCount(count + 1)}</span>   // Increase
<span data-l="dec">onClick={() => setCount(count - 1)}</span>   // Decrease
<span data-l="reset">onClick={() => setCount(0)}</span>           // Reset`;
  const act = (kind, text, f) => {
    f(); renders++;
    $("#c2-num").textContent = c; $("#c2-renders").textContent = renders; flash($("#c2-num"));
    $$("[data-l]", root).forEach(x => x.classList.toggle("run", x.dataset.l === kind));
    $("#c2-log").innerHTML = `1. You clicked <b>${text}</b><br>2. ${kind==="reset"?"setCount(0)":`setCount(${c})`} ran<br>3. React updated the state and re-rendered<br>4. Screen now shows <b>${c}</b>`;
  };
  $("#c2-inc").onclick = () => act("inc","Increase",()=>c++);
  $("#c2-dec").onclick = () => act("dec","Decrease",()=>c--);
  $("#c2-reset").onclick = () => act("reset","Reset",()=>c=0);
}
