(() => {
  "use strict";

  function setFieldError(field, message) {
    const error = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
  }

  function validateField(field) {
    const value = field.value.trim();
    let message = "";
    if (!value)
      message =
        field.name === "name"
          ? "Подскажите, как к вам обращаться"
          : field.name === "email"
            ? "Укажите email для ответа"
            : "Расскажите немного о задаче";
    else if (field.name === "email" && !field.validity.valid)
      message = "Проверьте адрес: например, name@example.ru";
    setFieldError(field, message);
    return !message;
  }

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-contact-form]");
    if (!form) return;
    event.preventDefault();

    const fields = [...form.querySelectorAll("[required]")];
    const results = fields.map(validateField);
    const firstError = results.indexOf(false);
    if (firstError !== -1) {
      fields[firstError].focus();
      return;
    }

    form.querySelector(".form-fields").hidden = true;
    const attachment = form.querySelector(".attachment");
    if (attachment) attachment.hidden = true;
    form.querySelector(".form-submit:not(.form-reset)").hidden = true;
    form.querySelector(".form-success").hidden = false;
    form.querySelector(".form-reset").hidden = false;
    form.classList.add("is-sent");
    form.querySelector(".form-success h3").focus({ preventScroll: true });
  });

  document.addEventListener("input", (event) => {
    const field = event.target;
    if (field.matches("[data-contact-form] [required][aria-invalid=true]"))
      validateField(field);
  });

  document.addEventListener("focusout", (event) => {
    const field = event.target;
    if (
      field.matches("[data-contact-form] [required]") &&
      (field.value || field.hasAttribute("aria-invalid"))
    )
      validateField(field);
  });

  document.addEventListener("reset", (event) => {
    const form = event.target;
    if (!form.matches("[data-contact-form]")) return;

    form.querySelector(".form-fields").hidden = false;
    form.querySelector(".attachment")?.removeAttribute("hidden");
    const submit = form.querySelector(".form-submit:not(.form-reset)");
    submit.hidden = false;
    submit.disabled = false;
    form.querySelector(".form-success").hidden = true;
    form.querySelector(".form-reset").hidden = true;
    form.querySelectorAll(".field-error").forEach((error) => {
      error.hidden = true;
      error.textContent = "";
    });
    form.querySelectorAll("[aria-invalid]").forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
    form.classList.remove("is-sent");
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".form-reset");
    if (!button) return;
    const form = button.closest("[data-contact-form]");
    form.reset();
    form.querySelector("[name=name]").focus({ preventScroll: true });
  });
})();
