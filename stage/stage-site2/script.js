// ============================================
// SYSTÈME D'ONGLETS pour la page Prestations
// ============================================

// 1. On récupère TOUS les onglets
const onglets = document.querySelectorAll('.onglet');

// 2. On récupère TOUS les contenus (sections Femmes, Hommes, etc.)
const contenus = document.querySelectorAll('.prestations-contenu');


// 3. Fonction qui affiche UNE section et active SON onglet
function montrerSection(idCible) {
    // a) Cacher TOUS les contenus + retirer la classe 'animate'
    contenus.forEach(contenu => {
        contenu.style.display = 'none';
        contenu.classList.remove('animate');
    });

    // b) Afficher SEULEMENT le contenu cliqué
    const sectionAffichee = document.getElementById(idCible);
    if (sectionAffichee) {
        sectionAffichee.style.display = 'grid';

        // Forcer le navigateur à "réinitialiser" l'élément avant l'animation
        void sectionAffichee.offsetWidth;

        // Ajouter la classe 'animate' pour déclencher l'animation
        sectionAffichee.classList.add('animate');
    }

    // c) Retirer "active" de TOUS les onglets
    onglets.forEach(onglet => {
        onglet.classList.remove('active');
    });

    // d) Ajouter "active" à l'onglet correspondant
    const ongletActif = document.querySelector(`.onglet[href="#${idCible}"]`);
    if (ongletActif) {
        ongletActif.classList.add('active');
    }
}


// 4. Quand on CLIQUE sur un onglet, on appelle la fonction
onglets.forEach(onglet => {
    onglet.addEventListener('click', (e) => {
        // Empêche le navigateur de scroller automatiquement
        e.preventDefault();

        // Récupère l'id de la section (ex: "femmes")
        const id = onglet.getAttribute('href').substring(1); // enlève le "#"

        // Affiche cette section
        montrerSection(id);
    });
});


// 5. Au CHARGEMENT de la page, vérifier si l'URL contient un # (ancre)
// Exemple : prestations.html#hommes → afficher Hommes au lieu de Femmes
window.addEventListener('load', () => {
    const hash = window.location.hash; // ex: "#hommes" ou ""

    if (hash) {
        const id = hash.substring(1); // enlève le "#" → "hommes"
        montrerSection(id);
    } else if (document.getElementById('femmes')) {
        // Si on est sur la page prestations, on affiche Femmes par défaut
        montrerSection('femmes');
    }
});


// ============================================
// ANIMATIONS AU SCROLL (page d'accueil)
// ============================================

// Liste des éléments qu'on veut animer au scroll
const elementsAnimes = document.querySelectorAll(
    '.incontournables_content, ' +
    '.carte, ' +
    '.promesses_content, ' +
    '.promesses > div:not(.promesses_content), ' +
    '.expertise_content, ' +
    '.expertise_main, ' +
    '.expertise_seconde > *'
);

// Pour chaque élément : on lui ajoute la classe 'scroll-animate'
// (état initial : invisible et décalé vers le bas)
elementsAnimes.forEach(el => {
    el.classList.add('scroll-animate');
});

// IntersectionObserver = détecte quand un élément entre dans l'écran
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Si l'élément est VISIBLE dans l'écran
        if (entry.isIntersecting) {
            // On ajoute la classe 'visible' → l'animation se déclenche
            entry.target.classList.add('visible');
            // On arrête d'observer (animation 1 seule fois)
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1   // se déclenche quand 10% de l'élément est visible
});

// On observe tous les éléments à animer
elementsAnimes.forEach(el => {
    observer.observe(el);
});
