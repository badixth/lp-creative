import { mountAquarium } from "./aquarium.js";

const globe = new Image();
globe.src = new URL("./assets/globe-turquoise.webp", import.meta.url).href;
await globe.decode();
const scene = mountAquarium(
  document.querySelector("#ocean"),
  document.querySelector("#sound"),
  globe,
);
const pause = document.querySelector("#pause");
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
function updatePause() {
  scene.setPaused(paused);
  pause.setAttribute("aria-pressed", String(paused));
  pause.setAttribute(
    "aria-label",
    paused ? "Resume animation" : "Pause animation",
  );
  pause
    .querySelector("path")
    .setAttribute("d", paused ? "M4 2l10 6-10 6Z" : "M4 3h3v10H4zM9 3h3v10H9z");
}
pause.addEventListener("click", () => {
  paused = !paused;
  updatePause();
});
updatePause();
