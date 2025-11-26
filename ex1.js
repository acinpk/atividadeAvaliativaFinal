let numeros = [2,4,6,8]
let res = 0
numeros.forEach(element => res += element);
console.log(res)

// *********

let numeros2 = [2,4,6,8]
const resultado = numeros2.reduce((acumulador, numeroAtual) => acumulador + numeroAtual,0)
console.log(resultado)