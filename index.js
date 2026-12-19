// Détecte si chaque image est en format paysage (plus large que haute) et, si c'est le cas, ajoute une classe paysage à son conteneur. Le CSS peut alors faire occuper à cette image les deux colonnes de la grille.
document.querySelectorAll('.projet img').forEach(img => {
    const verifierOrientation = () => {
      // Si la largeur est supérieure à la hauteur : une image sur les deux colonnes
      if (img.naturalWidth > img.naturalHeight) {
        img.parentElement.classList.add('paysage');
      }
    };

    // Vérifie immédiatement si l'image est déjà en cache, sinon attend qu'elle charge
    if (img.complete) {
      verifierOrientation();
    } else {
      img.addEventListener('load', verifierOrientation);
    }
  });