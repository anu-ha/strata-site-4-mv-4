(() => {
  "use strict";

  const pagesWithSeparateFiles = /\/(materials|services)\.html$/;
  const reducedMotion = () => document.documentElement.classList.contains("reduce-motion");
  let navigationController;

  async function navigate(url, push = true) {
    navigationController?.abort();
    const controller = new AbortController();
    navigationController = controller;
    try {
      document.documentElement.classList.add("is-navigating");
      const response = await fetch(url.href, { signal: controller.signal });
      if (!response.ok) throw new Error("Page unavailable");
      const next = new DOMParser().parseFromString(await response.text(), "text/html");
      const main = next.querySelector("main");
      if (!main) throw new Error("Page not found");
      if (controller.signal.aborted) return;

      const update = () => {
        document.querySelector("main").replaceWith(main);
        document.title = next.title;
        document.body.dataset.page = next.body.dataset.page;
        document.querySelectorAll("nav a").forEach((link) => {
          if (new URL(link.href).pathname === url.pathname)
            link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
        if (push) history.pushState({}, "", url.href);
        window.scrollTo({ top: 0, behavior: "instant" });
        main.focus({ preventScroll: true });
      };

      if (document.startViewTransition && !reducedMotion()) {
        const transition = document.startViewTransition(update);
        await transition.finished;
      } else update();

      if (url.hash)
        document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({
          behavior: reducedMotion() ? "instant" : "smooth",
        });
    } catch (error) {
      if (error.name !== "AbortError") location.href = url.href;
    } finally {
      if (navigationController === controller)
        document.documentElement.classList.remove("is-navigating");
    }
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-page]");
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.download
    )
      return;

    const url = new URL(link.href);
    if (!/^https?:$/.test(location.protocol) || url.origin !== location.origin)
      return;
    if (url.pathname === location.pathname && url.hash) return;
    if (url.pathname === location.pathname) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reducedMotion() ? "instant" : "smooth" });
      return;
    }
    if (pagesWithSeparateFiles.test(url.pathname) || pagesWithSeparateFiles.test(location.pathname))
      return;

    event.preventDefault();
    navigate(url);
  });

  window.addEventListener("popstate", () => {
    if (!/^https?:$/.test(location.protocol) || pagesWithSeparateFiles.test(location.pathname))
      return;
    navigate(new URL(location.href), false);
  });
})();
