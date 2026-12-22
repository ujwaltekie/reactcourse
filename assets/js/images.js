/* ===== Image manifest =====
   Every picture on the site is listed HERE, in one place.
   To swap a picture, change only its "src". If a link ever breaks,
   the page shows a friendly placeholder (emoji + caption) instead.
   Logos: devicon via jsDelivr (open-source icon set).
   Photos: LoremFlickr serves free Creative-Commons Flickr photos by keyword
   ("lock" makes the same photo appear every time). */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const photo = (kw, lock) => `https://loremflickr.com/640/480/${kw}?lock=${lock}`;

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
  // photos (keyword based)
  ecommerce:{src: photo("online,shopping",11), alt:"Online shopping on a phone", emoji:"🛒"},
  lego:    {src: photo("lego,bricks",12),      alt:"Colourful LEGO bricks", emoji:"🧱"},
  pizza:   {src: photo("pizza",13),            alt:"A fresh pizza", emoji:"🍕"},
  recipe:  {src: photo("recipe,cooking",14),   alt:"A recipe and cooking", emoji:"📖"},
  familytree:{src: photo("family,tree",15),    alt:"A tree with branches", emoji:"🌳"},
  furniture:{src: photo("furniture,chair",16), alt:"A chair in a furniture store", emoji:"🪑"},
  apartment:{src: photo("apartment,building",17),alt:"An apartment building", emoji:"🏢"},
  coding:  {src: photo("laptop,coding",18),    alt:"A student coding on a laptop", emoji:"💻"},
  counter: {src: photo("tally,counter",19),    alt:"A hand tally counter", emoji:"🔢"},
  appstore:{src: photo("smartphone,apps",20),  alt:"Apps on a smartphone", emoji:"📱"},
  students:{src: photo("students,classroom",21),alt:"Students in a classroom", emoji:"🎓"},
  blueprint:{src: photo("blueprint,architecture",22),alt:"An architect's blueprint", emoji:"📐"},
  draft:   {src: photo("pencil,eraser",23),    alt:"A pencil and an eraser", emoji:"✏️"},
  website: {src: photo("website,design",24),   alt:"A website on a screen", emoji:"🌐"},
  toolbox: {src: photo("toolbox,tools",25),    alt:"A toolbox", emoji:"🧰"},
  rocket:  {src: photo("rocket,launch",26),    alt:"A rocket launching", emoji:"🚀"}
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
