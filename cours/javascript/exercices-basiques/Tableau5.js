let nombres = [1, 2, 3, 4, 5];

for (let i = 0; i < nombres.length; i++) {
  let resultat = nombres[i] + 3;

  if (resultat % 2 !== 0) {
    console.log(resultat);
  }
}