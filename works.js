function fitPhotos() {
    document.querySelectorAll('.photos-row').forEach(row => {
        const photos = Array.from(row.querySelectorAll('.photos'));
        const meta = row.querySelector('.project-meta');
        if (!meta) return;

        // 1. On réaffiche tout (utile au redimensionnement)
        photos.forEach(p => p.classList.remove('is-hidden'));

        // 2. Tant que le texte dépasse de la colonne,
        //    on masque la dernière image encore visible
        for (let i = photos.length - 1; i >= 0; i--) {
            const metaRight = meta.getBoundingClientRect().right;
            const rowRight = row.getBoundingClientRect().right;
            if (metaRight <= rowRight + 0.5) break;
            photos[i].classList.add('is-hidden');
        }
    });
}

window.addEventListener('load', fitPhotos);     // une fois les images chargées
window.addEventListener('resize', fitPhotos);   // au redimensionnement
if (document.fonts) document.fonts.ready.then(fitPhotos); // une fois Lato chargée