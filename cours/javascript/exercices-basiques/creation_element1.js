// Sélectionner la div
let container = document.getElementById("list");

// Créer la liste <ul>
let ul = document.createElement("ul");

// Créer les éléments <li>
let li1 = document.createElement("li");
li1.textContent = "Item 1";

let li2 = document.createElement("li");
li2.textContent = "Item 2";

let li3 = document.createElement("li");
li3.textContent = "Item 3";

// Ajouter les <li> dans le <ul>
ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);

// Ajouter le <ul> dans la div
container.appendChild(ul);