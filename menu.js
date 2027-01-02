// The three line menu beside the page title. A page gets it with <burger-menu></burger-menu> and this script.
// Every app is listed here once. Search, the Tools page and the Games page all read this list.
// To add an app, copy a line and change it. "words" are extra words that search finds it by.
const apps = [
  {group: "Tools", name: "TABulator", href: "/TabTool/", picture: "/tabulator.webp", about: "A basic set of calculators for Test and Balance field work", words: "hvac air balancing calculator"},
  {group: "Tools", name: "Moonrise", href: "/Moonrise/", picture: "/phase.webp", about: "A clean and simple moon phase and solar system info tool", words: "planets sun astronomy"},
  {group: "Tools", name: "ZebrArp", href: "/zebrarp/", picture: "/zebrarp.webp", about: "An analogue style drone synth with an arpeggiator and chorus", words: "music sound synthesizer plug-in plugin vst windows mac", plugin: "/zebrarp/ZebrArp-mac.zip"},
  {group: "Tools", name: "Stripes", href: "/stripes/", picture: "/stripes.webp", about: "A zebra and giraffe pattern maker that saves your design as an image", words: "zebra giraffe pattern generator wallpaper texture picture png"},
  {group: "Tools", name: "Pinstripes", href: "/pinstripes/", picture: "/pinstripes.webp", about: "A hot rod pinstripe maker that saves your design as an image", words: "hotrod hot rod kustom pattern generator picture png svg"},
  {group: "Tools", name: "Horse Weather LITE beta", href: "/horse-weather/", picture: "/horse-weather.webp", about: "Pixel horses in your real weather, with blanket times", words: "pixel horses blanket blanketing forecast field pony lite beta"},
  {group: "Games", name: "Sudoku", href: "/sudoku/", picture: "/sudoku.webp", about: "A light sudoku with notes, three levels and no timer", words: "numbers puzzle"},
  {group: "Games", name: "Blackjack", href: "/blackjack/", picture: "/blackjack.webp", about: "A simple blackjack played for points, with a coach mode", words: "cards 21"},
  {group: "Games", name: "Hold'em", href: "/holdem/", picture: "/holdem.webp", about: "A simple hold'em against the dealer, with a coach mode", words: "cards texas poker"},
  {group: "Games", name: "Chess", href: "/chess/", picture: "/chess.webp", about: "A simple chess against the computer, with three levels", words: "board"},
  {group: "Games", name: "BUTTER (alpha)", href: "/butter/", picture: "/butter.webp", about: "A low poly flying game with dogfights and landings, for Mac, Windows and Linux. Password needed to download", words: "flight plane airplane dogfight simulator canyon race landing jet gamepad download"},
];
const pages = [
  {name: "Home", href: "/", words: "tooth horse"},
  {name: "Tools", href: "/tools/"},
  {name: "Games", href: "/games/"},
  {name: "About", href: "/about/"},
  {name: "Feedback", href: "/feedback/", words: "comment contact message"},
].filter(page => page.href !== "/" || !["/", "/index.html"].includes(location.pathname)); // The home page needs no link to itself.

// Fills a page's <nav class="tiles" data-group="Tools"> with that group's apps.
for (const nav of document.querySelectorAll(".tiles[data-group]")) {
  for (const app of apps.filter(app => app.group === nav.dataset.group)) {
    const inside = `<img src="${app.picture}" width="800" height="600" alt=""><span>${app.name}</span><small>${app.about}</small>`;
    nav.insertAdjacentHTML("beforeend", app.plugin
      ? `<article class="two">${inside}<p><a href="${app.href}" aria-label="${app.name} on the web">Web</a><a href="${app.plugin}" data-plugin="${app.name}" aria-label="Download the ${app.name} plug-in">Plug-in</a></p></article>`
      : `<a href="${app.href}">${inside}</a>`);
  }
}

// A Plug-in button, <a href="....-mac.zip" data-plugin="name">, asks which computer it is for.
// The Windows download sits beside the Mac one and has the same name but for its ending.
document.addEventListener("click", event => {
  const link = event.target.closest?.("a[data-plugin]");
  if (!link) return;
  event.preventDefault();
  const popup = document.createElement("dialog"), mac = link.getAttribute("href");
  popup.setAttribute("aria-label", `${link.dataset.plugin} plug-in`);
  popup.innerHTML = `<style>
dialog.plugin{box-sizing:border-box;width:min(340px,calc(100vw - 32px));padding:18px;border:2px solid #3cc46e;border-radius:12px;background:#000;color:#fff;font:700 22px/1.2 "Barlow Semi Condensed","Arial Narrow","Segoe UI",sans-serif}
dialog.plugin::backdrop{background:#000000b3}
dialog.plugin div{display:flex;gap:10px;margin-top:14px}
dialog.plugin a{display:block;flex:1;width:auto;padding:12px 0;border:2px solid #3cc46e;border-radius:9px;background:#000;color:#fff;font:inherit;text-align:center;text-decoration:none;transform:none}
dialog.plugin a:focus-visible{outline:4px solid #fff;outline-offset:2px}
@media (hover:hover){dialog.plugin a:hover{background:#3cc46e;color:#000;transform:none}}
</style>${link.dataset.plugin} plug-in for<div><a href="${mac.replace("-mac.zip", "-windows.zip")}" download>Windows</a><a href="${mac}" download>Mac</a></div>`;
  popup.className = "plugin";
  // Choosing one closes it, and so does a tap beside it or the Escape key.
  popup.addEventListener("click", event => {
    const box = popup.getBoundingClientRect(), {clientX: x, clientY: y} = event;
    const beside = event.target === popup && (x < box.left || x > box.right || y < box.top || y > box.bottom);
    if (beside || event.target.closest("a")) setTimeout(() => popup.close());
  });
  popup.addEventListener("close", () => popup.remove());
  document.body.append(popup);
  popup.showModal();
});

// Ignores capitals and punctuation, so "holdem" finds Hold'em.
const plain = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, "");

function search(text) {
  const wanted = plain(text).split(" ").filter(Boolean);
  if (!wanted.length) return [];
  const startsName = item => plain(item.name).startsWith(wanted[0]);
  return [...apps, ...pages]
    .filter(item => {
      const words = plain([item.name, item.group, item.about, item.words].join(" ")).split(" ");
      return wanted.every(want => plain(item.name).includes(want) || words.some(word => word.startsWith(want)));
    })
    .sort((a, b) => startsName(b) - startsName(a));
}

customElements.define("burger-menu", class extends HTMLElement {
  connectedCallback() {
    // The shadow root keeps the page's own button and link styles out of the menu.
    const root = this.attachShadow({mode: "open"});
    root.innerHTML = `<style>
:host{position:relative;z-index:10;flex:none;display:block;font-size:22px;font-weight:700;line-height:1.2;color:#fff}
*{box-sizing:border-box}
[hidden]{display:none!important}
#burger{display:grid;gap:7px;align-content:center;width:48px;height:48px;margin-left:-6px;padding:0 6px;border:0;border-radius:10px;background:none;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#burger i{height:4px;border-radius:2px;background:currentColor;transition:transform .2s,opacity .2s}
#burger[aria-expanded=true]{color:#3cc46e}
#burger[aria-expanded=true] i:nth-child(1){transform:translateY(11px) rotate(45deg)}
#burger[aria-expanded=true] i:nth-child(2){opacity:0}
#burger[aria-expanded=true] i:nth-child(3){transform:translateY(-11px) rotate(-45deg)}
:focus-visible{outline:4px solid #fff;outline-offset:2px}
#panel{position:absolute;top:calc(100% + 8px);left:0;width:min(300px,calc(100vw - 32px));max-height:calc(100vh - 120px);overflow:auto;padding:12px;border:2px solid #3cc46e;border-radius:12px;background:#000}
input{display:block;width:100%;margin:0 0 8px;padding:11px 12px;border:2px solid #a6a6a6;border-radius:8px;background:#161616;color:#fff;font:inherit;font-size:20px;font-weight:500;appearance:none;-webkit-user-select:text;user-select:text}
input::placeholder{color:#c4c4c4;opacity:1}
a{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:11px 12px;border-radius:8px;color:inherit;text-decoration:none}
a small{color:#c4c4c4;font-size:16px;font-weight:500}
a[aria-current]{color:#3cc46e}
a:focus-visible,input:focus-visible{outline-width:3px;outline-offset:-2px}
p{margin:0;padding:11px 12px;font-weight:500}
@media (hover:hover){#burger:hover{color:#3cc46e}a:hover{background:#2b2b2b}}
@media (prefers-reduced-motion:reduce){#burger i{transition:none}}
</style>
<button id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="panel"><i></i><i></i><i></i></button>
<div id="panel" hidden>
<input type="search" placeholder="Search" aria-label="Search the apps and pages" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
<nav aria-label="Menu"></nav>
<p role="status" hidden></p>
</div>`;
    const el = selector => root.querySelector(selector);
    const burger = el("#burger"), panel = el("#panel"), input = el("input"), list = el("nav"), status = el("p");

    // With nothing typed the list is the menu. Otherwise it is what search found.
    const draw = () => {
      const typed = input.value.trim(), items = typed ? search(typed) : pages;
      list.innerHTML = items.map(item => `<a href="${item.href}"${item.href === location.pathname ? ' aria-current="page"' : ""}>${item.name}${typed ? `<small>${item.group || "Page"}</small>` : ""}</a>`).join("");
      status.hidden = items.length > 0;
      status.textContent = items.length ? "" : "Nothing found";
    };
    const toggle = open => {
      if (open) { input.value = ""; draw(); }
      panel.hidden = !open;
      // Moves the panel left where it would run off the right side of the screen.
      if (open) panel.style.left = Math.min(0, document.documentElement.clientWidth - 16 - this.getBoundingClientRect().left - panel.offsetWidth) + "px";
      burger.setAttribute("aria-expanded", open);
    };

    burger.addEventListener("click", () => toggle(panel.hidden));
    input.addEventListener("input", draw);
    input.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.isComposing && input.value.trim()) list.querySelector("a")?.click();
    });
    this.addEventListener("keydown", event => {
      if (panel.hidden) return;
      // Typing in the open menu must not reach a game's keyboard controls.
      event.stopPropagation();
      if (event.key === "Escape") { event.preventDefault(); toggle(false); burger.focus(); }
    });
    // A tap elsewhere, or moving on with the Tab key, closes the menu.
    document.addEventListener("pointerdown", event => { if (!event.composedPath().includes(this)) toggle(false); });
    this.addEventListener("focusout", event => { if (event.relatedTarget && event.relatedTarget !== this) toggle(false); });
    // Coming back with the Back button finds it closed.
    addEventListener("pageshow", event => { if (event.persisted) toggle(false); });
  }
});
