/* ===== Interactive widgets for Lecture 3 (uses helpers from widgets.js) ===== */
document.addEventListener("DOMContentLoaded", () => {
 multiWidget(); prevWidget(); inspectWidget(); liveWidget(); ctrlWidget(); numberWidget(); submitWidget(); formWidget();
});

const memBox = (label, val, id) => `<div class="sample" data-box="${id}" style="text-align:center"><small style="color:var(--muted)">${label}</small><br><b>${esc(val === "" ? '""' : val)}</b></div>`;

/* several state variables */
function multiWidget(){
 const root = $("#w-multi"); if(!root) return;
 const names = ["Alex","John","Maya"], ages = [14,15,16], cities = ["Dubai","London","Singapore"];
 let st = {name:"Alex", age:14, city:"Dubai"}, renders = 1, last = "";
 const draw = () => {
 $("#mu-screen").innerHTML = `<h3 style="margin:0 0 6px">Student Details</h3><p style="margin:2px 0">Name: <b>${st.name}</b></p><p style="margin:2px 0">Age: <b>${st.age}</b></p><p style="margin:2px 0">City: <b>${st.city}</b></p>`;
 $("#mu-mem").innerHTML = `<div class="grid3">${memBox("name",st.name,"name")}${memBox("age",st.age,"age")}${memBox("city",st.city,"city")}</div>`;
 $("#mu-renders").textContent = renders;
 if(last){ flash($(`[data-box="${last}"]`, root)); }
 };
 const go = (k, list, setter) => {
 const i = (list.indexOf(st[k]) + 1) % list.length; st[k] = list[i]; renders++; last = k;
 draw();
 $("#mu-log").innerHTML = `› ${setter}("${st[k]}") called<br>› only the <b>${k}</b> box changed<br>› the other two boxes kept their values`;
 };
 $("#mu-name").onclick = () => go("name", names, "setName");
 $("#mu-age").onclick = () => go("age", ages, "setAge");
 $("#mu-city").onclick = () => go("city", cities, "setCity");
 draw();
}

/* previous state */
function prevWidget(){
 const root = $("#w-prev"); if(!root) return;
 let a = 0, b = 0;
 const paint = () => { $("#pv-a").textContent = a; $("#pv-b").textContent = b; };
 $("#pv-ba").onclick = () => {
 // every call sees the SAME count from this render, so all three set it to count+1
 const snapshot = a; a = snapshot + 1; paint(); flash($("#pv-a"));
 $("#pv-la").innerHTML = `› count is ${snapshot} in this render<br>› setCount(${snapshot} + 1) ran 3 times<br>› each one asked for <b>${snapshot + 1}</b><br>› result: <b>${a}</b> (only +1)`;
 };
 $("#pv-bb").onclick = () => {
 const before = b; b = b + 3; paint(); flash($("#pv-b"));
 $("#pv-lb").innerHTML = `› 1st call: ${before} → ${before+1}<br>› 2nd call: ${before+1} → ${before+2}<br>› 3rd call: ${before+2} → ${before+3}<br>› result: <b>${b}</b> (+3)`;
 };
 $("#pv-reset").onclick = () => { a = 0; b = 0; paint(); $("#pv-la").textContent = ""; $("#pv-lb").textContent = ""; };
 paint();
}

/* the event object */
function inspectWidget(){
 const root = $("#w-inspect"); if(!root) return;
 let n = 0;
 $("#in-box").addEventListener("input", e => {
 n++;
 const v = e.target.value;
 $("#in-info").innerHTML =
 `<div class="sample"><code>event.type</code> → <b>"change"</b></div>` +
 `<div class="sample"><code>event.target</code> → <b>&lt;input&gt;</b> (the box you typed in)</div>` +
 `<div class="sample hl"><code>event.target.value</code> → <b>"${esc(v)}"</b></div>`;
 flash($("#in-info"));
 $("#in-log").innerHTML = `› onChange ran (${n} time${n>1?"s":""} so far)<br>› it ran again for <b>every</b> key you pressed` ;
 });
 $("#in-info").innerHTML = `<p style="margin:0;color:var(--muted)">Type in the box…</p>`;
}

/* live name display */
function liveWidget(){
 const root = $("#w-live"); if(!root) return;
 let name = "", renders = 1;
 const draw = () => {
 $("#lv-out").textContent = "Hello, " + name;
 $("#lv-state").innerHTML = memBox("name", name, "name"); $("#lv-renders").textContent = renders;
 };
 $("#lv-in").addEventListener("input", e => {
 name = e.target.value; renders++; draw(); flash($("#lv-out"));
 $("#lv-log").innerHTML = `› setName("${esc(name)}") called<br>› React re-rendered (render #${renders})<br>› the heading shows the new state`;
 });
 draw();
}

/* controlled component */
function ctrlWidget(){
 const root = $("#w-ctrl"); if(!root) return;
 const inp = $("#ct-in"), mode = $("#ct-mode"); let state = "Alex";
 const info = () => {
 const stuck = mode.value === "value";
 $("#ct-code").textContent = stuck
 ? `<input\n  value={name}\n/>`
 : `<input\n  value={name}\n  onChange={(e) => setName(e.target.value)}\n/>`;
 $("#ct-msg").innerHTML = stuck
 ? `The box always shows the state, and <b>nothing ever changes the state</b>. So you can't type. (React also prints a warning in the console.)`
 : `You type → <code>onChange</code> updates the state → React re-renders → the box shows the new state.`;
 };
 inp.value = state; info();
 inp.addEventListener("input", e => {
 if(mode.value === "value"){ inp.value = state; $("#ct-log").innerHTML = `› you pressed a key<br>› no onChange, so state is still "${esc(state)}"<br>› React puts "${esc(state)}" back into the box`; flash(inp); return; }
 state = inp.value; $("#ct-state").textContent = '"' + state + '"';
 $("#ct-log").innerHTML = `› onChange → setName("${esc(state)}")<br>› state is now "${esc(state)}"<br>› the box shows the state`; flash($("#ct-state"));
 });
 mode.onchange = () => { state = "Alex"; inp.value = state; $("#ct-state").textContent = '"Alex"'; $("#ct-log").textContent = ""; info(); };
 $("#ct-state").textContent = '"' + state + '"';
}

/* number input gives text */
function numberWidget(){
 const root = $("#w-num"); if(!root) return;
 const a = $("#nm-a"), b = $("#nm-b");
 const paint = () => {
 const x = a.value, y = b.value;
 $("#nm-types").innerHTML = `<code>event.target.value</code> for A is <b>"${esc(x)}"</b>, type: <b>${typeof x}</b><br>for B it is <b>"${esc(y)}"</b>, type: <b>${typeof y}</b>`;
 $("#nm-bad").textContent = '"' + (x + y) + '"';
 $("#nm-good").textContent = Number(x) + Number(y);
 $("#nm-empty").textContent = Number("");
 };
 a.addEventListener("input", paint); b.addEventListener("input", paint); paint();
}

/* name + submittedName */
function submitWidget(){
 const root = $("#w-submit"); if(!root) return;
 let name = "", sub = "";
 const draw = () => {
 $("#su-state").innerHTML = `<div class="grid2">${memBox("name", name, "name")}${memBox("submittedName", sub, "sub")}</div>`;
 $("#su-out").textContent = "Welcome, " + sub;
 };
 $("#su-in").addEventListener("input", e => { name = e.target.value; draw(); flash($('[data-box="name"]', root));
 $("#su-log").innerHTML = `› setName("${esc(name)}")<br>› the heading below has <b>not</b> changed`; });
 $("#su-btn").onclick = () => { sub = name; draw(); flash($('[data-box="sub"]', root)); flash($("#su-out"));
 $("#su-log").innerHTML = `› handleSubmit() ran<br>› setSubmittedName("${esc(name)}")<br>› now the heading shows it`; };
 draw();
}

/* the finished form */
function formWidget(){
 const root = $("#w-form"); if(!root) return;
 let student = null;
 const draw = () => {
 $("#fm-state").textContent = "const [student, setStudent] = " + (student ? JSON.stringify(student, null, 1).replace(/\n\s*/g, " ") : "null");
 $("#fm-out").innerHTML = student
 ? `<div class="sample" style="background:var(--mint)"><b>Student Details</b><br>Name: ${esc(student.name)}<br>Age: ${esc(student.age)}<br>City: ${esc(student.city)}</div>`
 : `<p style="color:var(--muted);margin:0">student is <code>null</code>, so <code>student &amp;&amp; (...)</code> shows nothing.</p>`;
 $("#fm-live").innerHTML = `name = <b>"${esc($("#fm-name").value)}"</b> · age = <b>"${esc($("#fm-age").value)}"</b> · city = <b>"${esc($("#fm-city").value)}"</b>`;
 };
 ["#fm-name","#fm-age","#fm-city"].forEach(s => $(s).addEventListener("input", draw));
 $("#fm-city").addEventListener("change", draw);
 $("#fm-go").onclick = () => { student = {name:$("#fm-name").value, age:$("#fm-age").value, city:$("#fm-city").value}; draw(); flash($("#fm-out")); };
 $("#fm-reset").onclick = () => { student = null; $("#fm-name").value = ""; $("#fm-age").value = ""; $("#fm-city").value = ""; draw(); };
 draw();
}
