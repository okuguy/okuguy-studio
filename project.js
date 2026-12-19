// Transforme la molette de la souris en défilement horizontal sur le conteneur des images de projets

const conteneur = document.querySelector('.photos-row');

conteneur.addEventListener('wheel', (evenement) => {
    // Empêche le défilement vertical de la page
    evenement.preventDefault(); 
    
    // Applique le mouvement vertical à l'axe horizontal
    conteneur.scrollLeft += evenement.deltaY * 2;
});