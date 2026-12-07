(() => {
  "use strict";

  let lastModalTrigger = null;

  function updateScrollLock() {
    document.body.classList.toggle("is-locked", !!document.querySelector("dialog[open]"));
  }

  function openModal(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal || modal.open) return;
    lastModalTrigger = trigger;

    if (id === "order-modal") {
      const form = modal.querySelector("form");
      form.reset();
      if (trigger.dataset.service)
        form.querySelector("[name=message]").value =
          "Интересует услуга «" + trigger.dataset.service + "». ";
    }
    modal.querySelectorAll(".legal-body").forEach((body) => {
      body.scrollTop = 0;
    });
    modal.classList.remove("is-closing");
    modal.showModal();
    updateScrollLock();
    if (id !== "order-modal")
      modal.querySelector(".modal-close").focus({ preventScroll: true });
  }

  function closeModal(modal) {
    if (!modal?.open || modal.classList.contains("is-closing")) return;
    const finish = () => {
      modal.close();
      modal.classList.remove("is-closing");
      updateScrollLock();
      if (lastModalTrigger?.isConnected)
        lastModalTrigger.focus({ preventScroll: true });
    };
    if (document.documentElement.classList.contains("reduce-motion")) finish();
    else {
      modal.classList.add("is-closing");
      setTimeout(finish, 190);
    }
  }

  document.querySelectorAll("dialog").forEach((modal) => {
    modal.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeModal(modal);
    });
    modal.addEventListener("click", (event) => {
      if (event.target !== modal) return;
      const bounds = modal.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        closeModal(modal);
    });
    modal.addEventListener("close", updateScrollLock);
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-modal]");
    if (trigger) {
      openModal(trigger.dataset.openModal, trigger);
      return;
    }
    const close = event.target.closest("[data-close-modal]");
    if (close) closeModal(close.closest("dialog"));
  });
})();
