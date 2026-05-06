// Créer le <p>
let p = document.createElement("p");

// Ajouter le texte
p.textContent = "Bonjour le monde";

// Sélectionner la div
let container = document.querySelector('.container');
// Ajouter le <p> à la div
container.appendChild(p);