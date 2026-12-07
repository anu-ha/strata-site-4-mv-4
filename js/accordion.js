(() => {
  "use strict";

  const accordion = document.querySelector("[data-accordion]");
  const buttons = [...accordion.querySelectorAll(".accordion-trigger")];

  function setAccordion(button, open) {
    button.setAttribute("aria-expanded", String(open));
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    panel.classList.toggle("is-open", open);
    panel.inert = !open;
  }

  accordion.addEventListener("click", (event) => {
    const button = event.target.closest(".accordion-trigger");
    if (!button) return;
    const open = button.getAttribute("aria-expanded") !== "true";
    buttons.forEach((other) => setAccordion(other, other === button && open));
  });

  accordion.addEventListener("keydown", (event) => {
    const button = event.target.closest(".accordion-trigger");
    if (!button || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key))
      return;

    event.preventDefault();
    const index = buttons.indexOf(button);
    const next = {
      Home: 0,
      End: buttons.length - 1,
      ArrowDown: (index + 1) % buttons.length,
      ArrowUp: (index - 1 + buttons.length) % buttons.length,
    };
    buttons[next[event.key]].focus();
  });
})();
