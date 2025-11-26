let frase = "A arara azul voa baixo."
let qtd = 0

for (let index = 0; index < frase.length; index++) {
  if(frase[index] === "a" || frase[index] === "A") qtd++;
}

console.log(qtd)