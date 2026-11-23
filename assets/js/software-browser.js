(() => {
  const browser = document.querySelector("[data-software-browser]");
  if (!browser) return;

  const links = [...browser.querySelectorAll(".software-sidebar a")];
  let pending;

  async function navigate(url, addHistory) {
    pending?.abort();
    const request = new AbortController();
    pending = request;
    const detail = browser.querySelector(".software-detail");
    detail.setAttribute("aria-busy", "true");

    try {
      const response = await fetch(url, { signal: request.signal });
      if (!response.ok) throw new Error("Unable to load project");
      const page = new DOMParser().parseFromString(await response.text(), "text/html");
      const replacement = page.querySelector(".software-detail");
      if (!replacement) throw new Error("Project content missing");
      if (request.signal.aborted) return;

      detail.replaceWith(replacement);
      document.title = page.title;
      const selected = page.querySelector('.software-sidebar [aria-current="page"]');
      links.forEach((link) => {
        if (selected && new URL(link.href).pathname === new URL(selected.getAttribute("href"), window.location.href).pathname) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
      if (addHistory) history.pushState(null, "", url);
      replacement.querySelector("h2").focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 767px)").matches) {
        replacement.scrollIntoView({ block: "start" });
      }
    } catch (error) {
      if (error.name !== "AbortError") window.location.assign(url);
    } finally {
      if (pending === request) browser.querySelector(".software-detail").removeAttribute("aria-busy");
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(new URL(link.href), true);
    });
  });

  window.addEventListener("popstate", () => navigate(new URL(window.location.href), false));
})();
