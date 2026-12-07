(() => {
  "use strict";

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function setMotionPreference() {
    document.documentElement.classList.toggle("reduce-motion", reduceMotion.matches);
  }

  setMotionPreference();
  reduceMotion.addEventListener("change", setMotionPreference);
})();
