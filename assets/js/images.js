/* ===== Image manifest =====
   Every picture on the site is listed HERE, in one place.
   To swap a picture, change only its "src". If a link ever breaks,
   the page shows a friendly placeholder (emoji + caption) instead.
   Logos:         devicon (open-source icon set) via jsDelivr.
   Illustrations: FreeSVG / OpenClipart (public domain, CC0) - FS(id) below.
   Avatars:       DiceBear (free avatar API) - avatar(seed) below. */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const FS = id => `https://freesvg.org/converts/${id}/2400`;
const avatar = seed => `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
window.avatar = avatar;

window.IMAGES = {
  // logos
  react:   {src: DEVICON+"react/react-original.svg",       alt:"React logo", emoji:"⚛️"},
  meta:    {src: DEVICON+"facebook/facebook-original.svg", alt:"Facebook (Meta) logo", emoji:"📘"},
  insta:   {src: DEVICON+"instagram/instagram-original.svg", alt:"Instagram logo", emoji:"📸"},
  node:    {src: DEVICON+"nodejs/nodejs-original.svg",     alt:"Node.js logo", emoji:"🟩"},
  npm:     {src: DEVICON+"npm/npm-original-wordmark.svg",  alt:"npm logo", emoji:"📦"},
  vite:    {src: DEVICON+"vitejs/vitejs-original.svg",     alt:"Vite logo", emoji:"⚡"},
  js:      {src: DEVICON+"javascript/javascript-original.svg", alt:"JavaScript logo", emoji:"🟨"},
  html:    {src: DEVICON+"html5/html5-original.svg",       alt:"HTML5 logo", emoji:"🧱"},
  css:     {src: DEVICON+"css3/css3-original.svg",         alt:"CSS3 logo", emoji:"🎨"},
  vscode:  {src: DEVICON+"vscode/vscode-original.svg",     alt:"VS Code logo", emoji:"📝"},
  nextjs:  {src: DEVICON+"nextjs/nextjs-original.svg",     alt:"Next.js logo", emoji:"▲"},
  angular: {src: DEVICON+"angularjs/angularjs-original.svg", alt:"Angular logo", emoji:"🅰️"},
  // illustrations (FreeSVG, public domain)
  ecommerce:{src: "https://freesvg.org/img/Online-Shopping.png",  alt:"Cartoon of a woman shopping online", emoji:"🛒"},
  lego:     {src: FS(29845),  alt:"Cartoon stackable building blocks", emoji:"🧱"},
  pizza:    {src: FS(169692), alt:"Cartoon pizza", emoji:"🍕"},
  recipe:   {src: FS(161153), alt:"Cartoon chef with a recipe book", emoji:"📖"},
  familytree:{src: "https://freesvg.org/img/DrzewoSVG.png", alt:"Cartoon family tree", emoji:"🌳"},
  furniture:{src: "https://freesvg.org/img/littlestorefront.png", alt:"Cartoon store front", emoji:"🏪"},
  apartment:{src: "https://freesvg.org/img/1713641202colorful-apartment-building.png", alt:"Cartoon apartment building", emoji:"🏢"},
  coding:   {src: FS(6829),   alt:"Cartoon character with a laptop", emoji:"💻"},
  counter:  {src: FS(10890),  alt:"Cartoon touchscreen phone", emoji:"📱"},
  draft:    {src: FS(105711), alt:"Cartoon pencil with an eraser", emoji:"✏️"},
  rocket:   {src: FS(27167),  alt:"Cartoon rocket", emoji:"🚀"},
  stage:    {src: "https://freesvg.org/img/theatre-scene_1796214077_140f8923.png", alt:"Theatre stage with red curtains", emoji:"🎭"},
  plug:     {src: "https://freesvg.org/img/liftarn-Electrical-outlet-and-plug.png", alt:"Electrical outlet and plug", emoji:"🔌"},
  classroom:{src: "https://freesvg.org/img/classroom-blackboard_1768504250.png", alt:"Classroom with a blackboard", emoji:"🧑‍🏫"},
  tv:       {src: "https://freesvg.org/img/Machovka_TV_set_5.png", alt:"TV set and remote control", emoji:"📺"},
  clock:    {src: "https://freesvg.org/img/sveglia.png", alt:"Retro alarm clock", emoji:"⏰"},
  robot2:   {src: "https://api.dicebear.com/9.x/bottts/svg?seed=Reconcile&backgroundColor=ffdfbf", alt:"Cartoon robot", emoji:"🤖"},
  bulb:     {src: "https://freesvg.org/img/Lightbulb-Bright.png", alt:"A glowing light bulb", emoji:"💡"},
  soccer:   {src: "https://freesvg.org/img/kobo_Soccer_toon_2.png", alt:"Cartoon football player", emoji:"⚽"},
  clipboard:{src: "https://freesvg.org/img/revans2_Clipboard_Background.png", alt:"A clipboard with a form", emoji:"📋"},
  calc:     {src: "https://freesvg.org/img/simple-calculator-01.png", alt:"A simple calculator", emoji:"🧮"},
  calc2:    {src: "https://freesvg.org/img/calculator.png", alt:"An old calculator", emoji:"🧮"},
  // avatars (DiceBear)
  av1:{src: avatar("Alex"),  alt:"Avatar of Alex", emoji:"🧑"},
  av2:{src: avatar("John"),  alt:"Avatar of John", emoji:"🧑"},
  av3:{src: avatar("Maya"),  alt:"Avatar of Maya", emoji:"🧑"}
};

/* Fill every <img data-img="key"> and add a graceful fallback. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img[data-img]").forEach(img => {
    const d = window.IMAGES[img.dataset.img];
    if (!d) return;
    img.alt = d.alt; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      const box = document.createElement("div");
      box.className = "fallback";
      box.innerHTML = `<div>${d.emoji}<small>${d.alt}</small></div>`;
      img.replaceWith(box);
    };
    img.src = d.src;
  });
});
