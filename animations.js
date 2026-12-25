// The Animations switch at the bottom of the page. A page gets it with <animations-switch></animations-switch> and this script.
// The script goes in the head without "type=module", so that a page with animations off never starts moving.
// The choice lasts for the visit: every page in the tab follows it until the tab is closed.
{
const root = document.documentElement;
const saved = () => { try { return sessionStorage.getItem("animations"); } catch { return null; } };
const isOn = () => root.dataset.animations === "on";
// Until someone uses the switch, it follows the device's own Reduce Motion setting.
const apply = () => { root.dataset.animations = saved() || (matchMedia("(prefers-reduced-motion:reduce)").matches ? "off" : "on"); };
apply();
document.head.insertAdjacentHTML("beforeend", "<style>[data-animations=off] *,[data-animations=off] ::before,[data-animations=off] ::after{animation:none!important;transition:none!important}</style>");

customElements.define("animations-switch", class extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    // It is black and white because the blend mode of the row it sits in inverts whatever is behind it.
    this.attachShadow({mode: "open"}).innerHTML = `<style>
:host{flex:none;display:block}
button{display:flex;align-items:center;gap:10px;min-height:44px;margin:0;padding:0;border:0;border-radius:8px;background:none;color:#fff;font:inherit;font-size:18px;font-weight:500;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent}
i{box-sizing:border-box;position:relative;width:44px;height:24px;border:2px solid #fff;border-radius:12px}
i::before{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff}
[aria-checked=true] i{background:#fff}
[aria-checked=true] i::before{left:23px;background:#000}
:focus-visible{outline:4px solid #fff;outline-offset:3px}
</style><button type="button" role="switch">Animations<i></i></button>`;
    const button = this.shadowRoot.querySelector("button");
    const draw = () => button.setAttribute("aria-checked", isOn());
    draw();
    button.addEventListener("click", () => {
      root.dataset.animations = isOn() ? "off" : "on";
      try { sessionStorage.setItem("animations", root.dataset.animations); } catch {}
      draw();
    });
    // The Back button can bring back a page from before the switch was used.
    addEventListener("pageshow", event => { if (event.persisted && saved()) { apply(); draw(); } });
  }
});
}
