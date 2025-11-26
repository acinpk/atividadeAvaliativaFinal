let notas = [9,8,6,10]
notas.forEach(nota => {
  if(nota >= 9) return console.log("A")
  if(nota >= 7) return console.log("B")
  if(nota < 7) return console.log("C")
});