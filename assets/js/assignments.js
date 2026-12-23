/* ===== Final assignments registry =====
   Add one entry per assignment. Each lecture can have several.
   The index page and each lecture page render their cards from this list.
   href is relative to the site root. */
window.ASSIGNMENTS = [
  {
    lecture: 1,
    title: "Student Profile Cards",
    summary: "Build a student directory with a Header, Footer and reusable StudentCard using props.",
    href: "assignments/lecture-1-student-profile-cards.html",
    level: "Project",
    topics: ["Components", "JSX", "Props"],
    img: "av1"
  },
  {
    lecture: 2,
    title: "Counter Application",
    summary: "Build an interactive counter with Increase, Decrease and Reset buttons using useState and onClick.",
    href: "assignments/lecture-2-counter-app.html",
    level: "Project",
    topics: ["useState", "Events", "Re-rendering"],
    img: "robot"
  }
  // Next ones go here, e.g. { lecture: 1, title: "...", href: "assignments/lecture-1-....html", ... }
];

function renderAssignments(box, list, base) {
  box.className = "cards";
  box.innerHTML = list.map(a => `
    <a class="lcard acard" href="${base}${a.href}">
      <div class="atop">
        <span class="abadge">Assignment</span>
        <img class="bgimg" data-img="${a.img || 'av1'}" alt="">
      </div>
      <span class="hand alabel">Lecture ${a.lecture} · ${a.level}</span>
      <h3>${a.title}</h3>
      <p style="margin:0 0 12px">${a.summary}</p>
      <div class="tags">${a.topics.map(t => `<span>${t}</span>`).join("")}</div>
      <span class="go">↗</span>
    </a>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-assignments]").forEach(box => {
    const lec = box.dataset.lecture;
    const list = window.ASSIGNMENTS.filter(a => !lec || String(a.lecture) === lec);
    const base = box.dataset.base || "";
    renderAssignments(box, list, base);
    // images were already scanned by images.js; fill the ones we just added
    box.querySelectorAll("img[data-img]").forEach(img => {
      const d = window.IMAGES && window.IMAGES[img.dataset.img]; if (!d) return;
      img.referrerPolicy = "no-referrer"; img.onerror = () => img.remove(); img.src = d.src;
    });
  });
});
