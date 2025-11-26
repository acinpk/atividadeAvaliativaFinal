let notas = [8,6,7]
let total = 0
let media = 0
notas.forEach(element => total += element);
media = total / notas.length

if (media >= 6) {
  console.log("Aprovado")
}else{
  console.log("Reprovado")
}
