// Génère la liste des projets de works.html à partir de PROJECTS
(function () {
  const list = document.querySelector(".projects-list");
  const fragment = document.createDocumentFragment();

  PROJECTS.forEach((p, index) => {
    // <a class="project" href="project.html?p=…">
    const link = el("a", "project");
    link.href = "project.html?p=" + encodeURIComponent(p.id);

    // Glyphe : a, b, c… selon la position dans la liste
    const glyph = el("div", "project-glyph");
    glyph.append(el("div", null, String.fromCharCode(97 + index)));

    // Colonne de gauche : titre
    const left = el("div", "infos-left");
    left.append(el("div", "project-title", p.title));

    // Colonne de droite : images (base + survol) puis métadonnées
    const row = el("div", "photos-row");
    for (let n = 1; n <= p.images; n++) {
      const photo = el("div", "photos");

      const base = el("img", "base-image");
      base.src = imgSrc(p.id, n, "m");   // miniature basse qualité
      base.alt = "";
      // Repli sur l'image complète si la miniature est introuvable
      base.addEventListener("error", () => { base.src = imgSrc(p.id, n); }, { once: true });

      const hover = el("img", "hover-image");
      hover.src = imgSrc(p.id, n, "o");  // image de survol (ancien `true`)
      hover.alt = "";

      photo.append(base, hover);
      row.append(photo);
    }

    const meta = el("div", "project-meta");
    meta.append(el("span", "project-class", p.category), el("span", "project-date", p.date));
    row.append(meta);

    const right = el("div", "infos-right");
    right.append(row);

    const infos = el("div", "project-infos");
    infos.append(left, right);

    link.append(glyph, infos);
    fragment.append(link);
  });

  list.append(fragment);
})();
