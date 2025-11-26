let numeros = [5,8,11,4,3]
let soma = 0
numeros.forEach(numero => {
  if(numero % 2 !== 0) soma += numero
});

console.log(soma)