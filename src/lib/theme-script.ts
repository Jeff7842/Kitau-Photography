/**
 * Runs before the page is drawn, so a dark-mode visitor never sees a white flash.
 * It uses the visitor's own choice first, then the setting on their device.
 */
export const themeScript = `(()=>{const d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)");const set=()=>{let t=null;try{t=localStorage.getItem("theme")}catch{}d.dataset.theme=t||(m.matches?"dark":"light")};set();m.addEventListener("change",set)})()`;
