// Mode clair / sombre.
// - Par défaut : suit le réglage du système (prefers-color-scheme).
// - Un clic sur « (< » (.menu-sous) bascule le mode ; ce choix est mémorisé
//   entre les pages et prend alors le dessus sur le réglage système.
// À charger dans le <head> de chaque page pour éviter un flash de la page claire.
(function () {
  const root = document.documentElement;
  const KEY = "theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  // Choix mémorisé s'il existe, sinon réglage du système
  function current() {
    return read() || (system.matches ? "dark" : "light");
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    const button = document.querySelector(".menu-bkg");
    if (button) button.setAttribute("aria-pressed", String(theme === "dark"));
  }

  // Appliqué immédiatement, avant le premier affichage de la page
  apply(current());

  // Tant que l'utilisateur n'a pas cliqué, on suit les changements du système
  system.addEventListener("change", () => {
    if (!read()) apply(current());
  });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".menu-bkg");
    if (!button) return;

    button.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "dark"));
    button.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      save(next);
    });
  });
})();
