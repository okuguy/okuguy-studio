// Affiche le projet demandé par l'URL : project.html?p=<id>
(function () {
  const id = new URLSearchParams(location.search).get("p");
  const p = PROJECTS.find(project => project.id === id);

  // Identifiant absent ou inconnu → retour à la liste
  if (!p) {
    location.replace("works.html");
    return;
  }

  document.title = p.title + " — Cizios Studio";

  const row = el("div", "photos-row");
   // Texte de présentation avant la première image (s'il existe)
  if (p.text) row.append(el("div", "project-text", p.text));
  for (let n = 1; n <= p.images; n++) {
    const img = el("img", "base-image");
    img.src = imgSrc(p.id, n);
    img.alt = p.title + " – " + n;
    row.append(img);
  }

  const meta = el("div", "project-meta");
  meta.append(
    el("div", "project-title", p.title),
    el("span", "project-class" , p.category),
    " - ",
    el("span", "project-date", p.date)
  );

  const project = el("div", "project");
  project.append(row, meta);

  document.querySelector(".projects-list").append(project);

  // Curseur = lettre du projet (même règle que dans works-render.js)
  if (matchMedia("(pointer: fine)").matches) {
    const cursor = el("div", "cursor-glyph", String.fromCharCode(97 + PROJECTS.indexOf(p)));
    document.body.append(cursor);
    document.documentElement.classList.add("custom-cursor");

    document.addEventListener("pointermove", e => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      cursor.classList.add("visible");
    });
    document.documentElement.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
  }
  // Bouton « Next » → projet suivant de la liste (retour au premier après le dernier)
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const nextLink = el("a", "project-next", "<\u202FNext\u202F>");
  nextLink.href = "project.html?p=" + encodeURIComponent(next.id);
  document.body.append(nextLink);
})();
