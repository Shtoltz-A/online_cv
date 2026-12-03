import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

/* Always open the page at the very top.
   Without this, the browser re-applies the previous scroll offset or navigates
   to a stale #section hash (nav links leave one in the address bar, and it
   survives reloads), which looks like "the page loads straight on Experience". */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

/* Pin to the top until the first real user input. One-shot scrolls can lose the
   race against the browser's late queued fragment-scroll (it waits for the SPA
   to mount the target section); pinning cancels it. The wheel/touch/key/pointer
   listener releases the pin the moment the user actually wants to move.
   NOTE: pointerdown must be in this list — a mouse click on a nav link is a
   navigation intent that fires no wheel/keydown, and an unreleased pin would
   drag every such click back to the top (rAF vs rAF), making nav links look
   dead right after a reload. */
const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
let released = false;
for (const ev of ["pointerdown", "wheel", "touchstart", "keydown"] as const) {
  window.addEventListener(ev, () => (released = true), { once: true, passive: true });
}
const pin = () => {
  if (released) return;
  toTop();
  requestAnimationFrame(pin);
};
toTop();
requestAnimationFrame(pin);
