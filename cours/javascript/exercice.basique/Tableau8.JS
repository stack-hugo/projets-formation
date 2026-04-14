 // Math / Science / Anglais
  let notes = [
              [12, 15, 14], // Timmy
              [10, 9, 8],   // Sarah
              [16, 18, 17]  // Alex
            ];

console.log(notes[1][0]);

for(let eleveindex = 0; eleveindex < notes.length; eleveindex++) {
  let tot=0;

  for(let noteindex = 0; noteindex < notes[eleveindex].length; noteindex++) {
    tot += notes[eleveindex][noteindex];
  }

  console.log("Moyenne de l'élève " + eleveindex + " : " + tot/3 + " / 20");
}