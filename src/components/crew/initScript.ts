export const skipStorageKey = "crew";

/** How long the page waits for the animation code before showing everything. */
const startTimeout = 2500;

/**
 * Runs before the first paint and is the only place that decides whether the
 * build animation may run. Without `data-crew="on"` all content is visible,
 * which covers no JavaScript, reduced motion, low-end devices, data saver,
 * a link to a specific section, a previous "skip" and code that arrives too late.
 */
export const crewInitScript = `(function(){var d=document.documentElement,n=navigator,c=n.connection||{};
if(location.hash)return;
try{if(sessionStorage.getItem("${skipStorageKey}")==="skipped")return}catch(e){}
if(!window.matchMedia||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if((n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2)||c.saveData||/2g$/.test(c.effectiveType||""))return;
if(!("IntersectionObserver" in window)||!window.CSS||!CSS.supports("clip-path","inset(0px)"))return;
d.dataset.crew="on";
setTimeout(function(){if(!d.dataset.crewReady)delete d.dataset.crew},${startTimeout})})()`;
