// Page d'accueil : la première image de chaque projet, dans la grille de index.css.
// (index.js ajoute ensuite la classe « paysage » aux images plus larges que hautes :
//  elles passent alors seules sur leur ligne, centrées.)
(function () {
  const grid = document.querySelector(".grille-projets");
  const fragment = document.createDocumentFragment();

 // Ordre aléatoire à chaque chargement (Fisher–Yates, sur une copie de la liste)
  const shuffled = [...PROJECTS];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  shuffled.forEach(p => {
    // <a class="projet" href="project.html?p=…"><img …></a>
    const link = el("a", "projet");
    link.href = "project.html?p=" + encodeURIComponent(p.id);

       const img = el("img");
    img.src = imgSrc(p.id, 1);
    img.alt = "";   // le titre ci-dessous sert de texte au lien

    link.append(img, el("span", "projet-titre", p.title));

    link.append(img);
    fragment.append(link);
  });

  grid.append(fragment);
})();