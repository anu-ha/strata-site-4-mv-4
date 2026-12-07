(() => {
  "use strict";

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-file-input]");
    if (button) document.getElementById(button.dataset.fileInput).click();
  });

  document.addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches(".attachment input[type=file]")) return;

    const attachment = input.closest(".attachment");
    const file = input.files?.[0];
    const status = attachment.querySelector(".attachment-name");
    const error = attachment.querySelector(".field-error");
    error.hidden = true;
    if (!file) {
      status.textContent = "";
      return;
    }

    const allowedType = /\.(stl|obj|zip)$/i.test(file.name);
    if (!allowedType || file.size > 25 * 1024 * 1024) {
      error.textContent = allowedType
        ? "Выберите файл до 25 МБ"
        : "Выберите файл STL, OBJ или ZIP";
      error.hidden = false;
      input.value = "";
      status.textContent = "";
      return;
    }

    const size = file.size < 1024 * 1024
      ? Math.max(1, Math.round(file.size / 1024)) + " КБ"
      : (file.size / (1024 * 1024)).toFixed(1) + " МБ";
    status.textContent = file.name + " · " + size;
  });

  document.addEventListener("reset", (event) => {
    const status = event.target.querySelector(".attachment-name");
    if (status) status.textContent = "";
  });
})();
