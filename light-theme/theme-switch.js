// The preview can switch themes without changing any project content.
(() => {
  const key = "busy-bee-theme-preview";
  const button = document.querySelector(".theme-switch");
  const lightSheet = document.querySelector("#light-theme");
  const themeImages = [...document.querySelectorAll("[data-ivory-src]")];
  for (const image of themeImages) image.dataset.darkSrc = image.getAttribute("src");

  function apply(theme) {
    const light = theme === "ivory";
    lightSheet.media = light ? "all" : "not all";
    document.documentElement.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(light));
    for (const image of themeImages) {
      image.src = light ? image.dataset.ivorySrc : image.dataset.darkSrc;
    }
    // Carry the choice across both pages even if file URLs cannot use storage.
    for (const link of document.querySelectorAll("a[href]")) {
      const to = new URL(link.href);
      if (to.protocol === location.protocol && to.host === location.host &&
          /^(index|projects)\.html$/.test(to.pathname.split("/").pop()) &&
          !link.getAttribute("href").startsWith("#")) {
        to.searchParams.set("theme", theme);
        link.href = to.href;
      }
    }
  }

  const requested = new URLSearchParams(location.search).get("theme");
  let last;
  try { last = localStorage.getItem(key); } catch {}
  const valid = value => ["ivory", "dark"].includes(value);
  apply(valid(requested) ? requested : valid(last) ? last : "ivory");
  button.hidden = false;
  button.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "ivory" ? "dark" : "ivory";
    try { localStorage.setItem(key, theme); } catch {}
    const url = new URL(location.href);
    url.searchParams.set("theme", theme);
    try { history.replaceState(null, "", url); } catch {}
    apply(theme);
  });
})();
