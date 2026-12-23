/* ===== Interactive widgets for Lecture 1 ===== */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const flash = el => { if(!el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); };

document.addEventListener("DOMContentLoaded", () => {
  counterWidget(); legoWidget(); propsWidget(); jsxWidget(); domWidget(); vdomWidget(); quizWidget();
});

/* 1) Counter: plain JS vs React way */
function counterWidget(){
  const root = $("#w-counter"); if(!root) return;
  let plain = 0, state = 0;
  const pOut = $("#plain-count"), pLog = $("#plain-log"), rOut = $("#react-count"), rLog = $("#react-log");
  const log = (el, t) => { el.innerHTML = `› ${t}<br>` + el.innerHTML; };
  $("#plain-up").onclick = () => { plain++; pOut.textContent = plain; flash(pOut);
    log(pLog, `count++ → <b>I</b> must find #count and change its text myself`); };
  $("#plain-down").onclick = () => { plain--; pOut.textContent = plain; flash(pOut);
    log(pLog, `count-- → <b>I</b> must find #count and change its text myself`); };
  const render = () => { rOut.textContent = state; flash(rOut); };      // React does this part for us
  $("#react-up").onclick = () => { state++; log(rLog, `setCount(${state}) → React re-draws the screen ✨`); render(); };
  $("#react-down").onclick = () => { state--; log(rLog, `setCount(${state}) → React re-draws the screen ✨`); render(); };
}

/* 2) Component builder */
function legoWidget(){
  const root = $("#w-lego"); if(!root) return;
  const stage = $("#lego-stage"), tree = $("#lego-tree");
  let parts = [];
  const defs = {
    Navbar:{cls:"b-nav", html:"🧭 Navbar"}, Header:{cls:"b-head", html:"🏷️ Header"},
    Card:{cls:"b-card", html:"🃏 Card"}, Button:{cls:"b-btn", html:"🔘 Button"}, Footer:{cls:"b-foot", html:"🦶 Footer"}
  };
  const paint = () => {
    stage.innerHTML = parts.length ? "" : '<p class="note" style="margin:0">Click a brick above to add it to your page 👆</p>';
    parts.forEach((p,i) => {
      const d = document.createElement("div");
      d.className = "blk " + defs[p].cls;
      d.innerHTML = `<span>${defs[p].html}</span><button title="remove" aria-label="remove ${p}">×</button>`;
      d.style.borderRadius = $("#lego-round").value + "px";
      d.querySelector("button").onclick = () => { parts.splice(i,1); paint(); };
      stage.appendChild(d);
    });
    const counts = parts.reduce((a,p)=>(a[p]=(a[p]||0)+1,a),{});
    tree.textContent = parts.length ? "<App>\n" + parts.map(p=>`  <${p} />`).join("\n") + "\n</App>" : "<App>\n</App>";
    $("#lego-note").textContent = Object.keys(counts).length
      ? "You wrote " + Object.keys(counts).length + " component type(s) but used " + parts.length + " piece(s)." : "";
  };
  $$("#w-lego [data-add]").forEach(b => b.onclick = () => { parts.push(b.dataset.add); paint(); });
  $("#lego-clear").onclick = () => { parts = []; paint(); };
  $("#lego-round").oninput = paint;
  paint();
}

/* 3) Props playground */
function propsWidget(){
  const root = $("#w-props"); if(!root) return;
  const f = {name:$("#pp-name"), age:$("#pp-age"), grade:$("#pp-grade"), subject:$("#pp-subject"), color:$("#pp-color")};
  const card = d => `<div style="background:${d.color};color:#15181B;border-radius:22px;padding:14px 18px;margin:8px 0">
    <div style="display:flex;gap:14px;align-items:center"><img src="${window.avatar(d.name||"student")}" width="64" height="64" alt="" style="border-radius:50%;background:#fff" onerror="this.remove()"><div><h3 style="margin:0">${esc(d.name||"…")}</h3><div>Age: ${esc(d.age)} · Grade: ${esc(d.grade)}</div><div>❤️ ${esc(d.subject)}</div></div></div></div>`;
  const upd = () => {
    const d = {name:f.name.value, age:f.age.value, grade:f.grade.value, subject:f.subject.value, color:f.color.value};
    const other = {name:"John", age:"15", grade:"9", subject:"Maths", color:"#FBD9F0"};
    $("#pp-out").innerHTML = card(d) + ($("#pp-two").checked ? card(other) : "");
    $("#pp-code").textContent =
`<StudentCard
  name="${d.name}"
  age={${Number(d.age)||0}}
  grade="${d.grade}"
  subject="${d.subject}"
/>` + ($("#pp-two").checked ? `\n\n<StudentCard\n  name="John"\n  age={15}\n  grade="9"\n  subject="Maths"\n/>` : "");
  };
  Object.values(f).forEach(i => i.oninput = upd); $("#pp-two").onchange = upd; upd();
}

/* 4) HTML -> JSX translator */
function jsxWidget(){
  const root = $("#w-jsx"); if(!root) return;
  const inp = $("#jx-in"), out = $("#jx-out"), rules = $("#jx-rules");
  const run = () => {
    let s = inp.value, notes = [];
    const apply = (re, rep, msg) => { if(re.test(s)){ s = s.replace(re, rep); notes.push(msg); } };
    apply(/\bclass=/g, "className=", "<code>class</code> → <code>className</code>");
    apply(/\bfor=/g, "htmlFor=", "<code>for</code> → <code>htmlFor</code>");
    apply(/\bon([a-z]+)=("|')([a-zA-Z_]\w*)\(\)\2/g, (m,e,q,fn)=>`on${e[0].toUpperCase()+e.slice(1)}={${fn}}`, "<code>onclick=\"fn()\"</code> → <code>onClick={fn}</code> (camelCase + curly braces)");
    apply(/<(img|input|br|hr)([^>]*?)(?<!\/)>/g, "<$1$2 />", "Void tags must close: <code>&lt;img&gt;</code> → <code>&lt;img /&gt;</code>");
    apply(/<!--([\s\S]*?)-->/g, "{/*$1*/}", "HTML comments → <code>{/* comment */}</code>");
    const roots = (inp.value.trim().match(/^<([a-zA-Z0-9]+)/gm)||[]).length;
    const topLevel = topLevelCount(inp.value);
    if(topLevel > 1){ s = "<>\n" + s.split("\n").map(l=>"  "+l).join("\n") + "\n</>"; notes.push("Many top-level tags → wrapped in one parent (a Fragment <code>&lt;&gt; &lt;/&gt;</code>)"); }
    out.textContent = "return (\n" + s.split("\n").map(l=>"  "+l).join("\n") + "\n);";
    rules.innerHTML = notes.length ? notes.map(n=>`<li>${n}</li>`).join("") : "<li>Nothing to change — this is already valid JSX 🎉</li>";
  };
  function topLevelCount(h){ // rough: count tags at depth 0
    let depth=0,c=0; const re=/<\/?([a-zA-Z0-9]+)[^>]*?(\/?)>/g; let m;
    const voids=["img","input","br","hr"];
    while((m=re.exec(h))){ const closing=m[0][1]==="/", self=m[2]==="/"||voids.includes(m[1]);
      if(closing) depth--; else { if(depth===0) c++; if(!self) depth++; } }
    return c;
  }
  inp.value = `<h1 class="title">My Page</h1>\n<img src="cat.jpg">\n<button onclick="sayHi()">Hi!</button>`;
  inp.oninput = run; run();
}

/* 5) DOM tree explorer */
function domWidget(){
  const root = $("#w-dom"); if(!root) return;
  const data = {id:"html",tag:"html",kids:[{id:"body",tag:"body",kids:[{id:"div",tag:"div",kids:[
    {id:"h1",tag:"h1",text:"Hello World",kids:[]},{id:"p",tag:"p",text:"Welcome to React",kids:[]},{id:"btn",tag:"button",text:"Click me",kids:[]}]}]}]};
  const treeEl = $("#dom-tree"), page = $("#dom-page"), info = $("#dom-info");
  const build = n => `<li><span class="node" data-id="${n.id}">&lt;${n.tag}&gt;</span>${n.kids.length?`<ul>${n.kids.map(build).join("")}</ul>`:""}</li>`;
  treeEl.innerHTML = `<ul style="border:0;padding:0">${build(data)}</ul>`;
  const kidsOf = {html:"1 child (body)", body:"1 child (div)", div:"3 children (h1, p, button)", h1:"no children — just text", p:"no children — just text", btn:"no children — just text"};
  const sel = id => {
    $$(".hl", root).forEach(x=>x.classList.remove("hl"));
    $(`.node[data-id="${id}"]`, treeEl).classList.add("hl");
    const t = $(`[data-id="${id}"]`, page); if(t) t.classList.add("hl");
    info.innerHTML = `You picked <b>&lt;${id==="btn"?"button":id}&gt;</b> — ${kidsOf[id]}.`;
  };
  $$(".node", treeEl).forEach(n => n.onclick = () => sel(n.dataset.id));
  $$("[data-id]", page).forEach(n => n.onclick = e => { e.stopPropagation(); sel(n.dataset.id); });
  $("#dom-change").onclick = () => { const h=$('[data-id="h1"] b',page); h.textContent = h.textContent==="Hello World" ? "Welcome to React!" : "Hello World"; flash(h); sel("h1");
    info.innerHTML += " <br>✅ JavaScript just changed this node through the DOM!"; };
  sel("div");
}

/* 6) DOM vs Virtual DOM */
function vdomWidget(){
  const root = $("#w-vdom"); if(!root) return;
  const mk = () => ({nav:"🛍️ ShopEasy", head:"Today's deals", p1:"👟 Shoes", p2:"🎒 Bag", p3:"⌚ Watch", qty:0, foot:"© ShopEasy"});
  let state = mk(), oldV = mk();
  const keys = ["nav","head","p1","p2","p3","qty","foot"];
  const label = {nav:"navbar",head:"heading",p1:"product 1",p2:"product 2",p3:"product 3",qty:"cart count",foot:"footer"};
  const view = (side) => keys.map(k => `<div class="sample" data-k="${k}" data-side="${side}">${k==="qty"?"🛒 Cart: ":""}<span>${esc(state[k])}</span></div>`).join("");
  const A = $("#vd-a"), B = $("#vd-b"), opsA = $("#vd-ops-a"), opsB = $("#vd-ops-b"), logB = $("#vd-log");
  let a=0,b=0;
  const draw = () => { A.innerHTML = view("a"); B.innerHTML = view("b"); };
  const act = (mut, nm) => {
    oldV = {...state}; mut(state);
    // Without React: rebuild everything
    A.innerHTML = view("a"); $$(".sample", A).forEach(flash); a += keys.length; opsA.textContent = a;
    // With React: diff first, then touch only what changed
    const diff = keys.filter(k => oldV[k] !== state[k]);
    logB.innerHTML = `1️⃣ State changed (${nm})<br>2️⃣ React builds a NEW virtual copy<br>3️⃣ Compares OLD vs NEW → differences: <b>${diff.map(k=>label[k]).join(", ")||"none"}</b><br>4️⃣ Updates only those in the real DOM`;
    diff.forEach(k => { const el = $(`[data-k="${k}"] span`, B); el.textContent = state[k]; flash(el.parentElement); });
    b += diff.length; opsB.textContent = b;
  };
  $("#vd-add").onclick = () => act(s => s.qty++, "Add to cart");
  $("#vd-title").onclick = () => act(s => s.head = s.head==="Today's deals" ? "Mega Sale! 🔥" : "Today's deals", "Change heading");
  $("#vd-reset").onclick = () => { state = mk(); oldV = mk(); a=b=0; opsA.textContent=opsB.textContent=0; logB.textContent="Click a button to see the steps."; draw(); };
  draw();
}

/* 7) Quiz */
function quizWidget(){
  const root = $("#quiz"); if(!root || !window.QUIZ) return;
  let score = 0, done = 0;
  window.QUIZ.forEach((q,qi) => {
    const d = document.createElement("div"); d.className = "q";
    d.innerHTML = `<p>${qi+1}. ${q.q}</p>` + q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("") + `<div class="why" hidden></div>`;
    $$(".opt", d).forEach(b => b.onclick = () => {
      if(d.dataset.done) return; d.dataset.done = 1; done++;
      const ok = +b.dataset.i === q.a; if(ok) score++;
      b.classList.add(ok?"right":"wrong"); if(!ok) $$(".opt", d)[q.a].classList.add("right");
      const w = $(".why", d); w.hidden = false; w.textContent = (ok?"✅ ":"❌ ") + q.why;
      $("#quiz-score").textContent = `Score: ${score} / ${window.QUIZ.length}` + (done===window.QUIZ.length ? (score===window.QUIZ.length ? " — Perfect! 🏆" : " — finished! Review the lessons you missed.") : "");
    });
    root.appendChild(d);
  });
}
