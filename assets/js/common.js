/* ===== Shared behaviour: theme toggle, progress bar, copy buttons, TOC highlight ===== */
(function(){
  const root = document.documentElement;
  const get = k => { try { return localStorage.getItem(k); } catch(e){ return null; } };
  const set = (k,v) => { try { localStorage.setItem(k,v); } catch(e){} };
  const saved = get("theme");
  const pref = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.setAttribute("data-theme", saved || pref);

  const ICON = {
    light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
  };
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-toggle-theme]").forEach(b => {
      const paint = () => b.innerHTML = ICON[root.getAttribute("data-theme")==="dark" ? "dark" : "light"];
      paint();
      b.addEventListener("click", () => {
        const n = root.getAttribute("data-theme")==="dark" ? "light" : "dark";
        root.setAttribute("data-theme", n); set("theme", n);
        document.querySelectorAll("[data-toggle-theme]").forEach(x => x.innerHTML = ICON[n]);
      });
    });

    const bar = document.getElementById("progress");
    if (bar) addEventListener("scroll", () => {
      const h = document.documentElement;
      bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
    }, {passive:true});

    document.querySelectorAll("pre[data-lang]").forEach(pre => {
      const t = document.createElement("span");
      t.className = "lang"; t.textContent = pre.dataset.lang;
      const k = pre.dataset.lang.toLowerCase();
      t.dataset.k = k.includes("javascript") ? "js" : k.includes("jsx")||k.includes("react") ? "react" : k.includes("html") ? "html" : "plain";
      pre.prepend(t);
    });
    document.querySelectorAll("pre").forEach(pre => {
      if (pre.dataset.nocopy !== undefined) return;
      const b = document.createElement("button");
      b.className = "copy"; b.textContent = "Copy";
      b.onclick = () => {
        const t = pre.querySelector("code").innerText;
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(
          () => { b.textContent = "Copied ✓"; setTimeout(()=>b.textContent="Copy",1200); },
          () => { b.textContent = "Press Ctrl+C"; setTimeout(()=>b.textContent="Copy",1500); });
      };
      pre.appendChild(b);
    });

    const links = [...document.querySelectorAll(".chips a")];
    if (links.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.getAttribute("href")==="#"+e.target.id));
      }), {rootMargin:"-30% 0px -60% 0px"});
      document.querySelectorAll(".lesson").forEach(s => io.observe(s));
    }
  });
})();
