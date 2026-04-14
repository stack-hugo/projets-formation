let fruits = ["pomme", "banane", "orange", "kiwi"];


let recherche = prompt("Quel fruit cherches-tu ?");


let index = fruits.indexOf(recherche);

if (index !== -1) {
  console.log("Trouvé à l’index " + index);
} else {
  console.log("Fruit non trouvé");
}