const leia = require("readline-sync")
// let n = leia.questionInt("Digite o numero um:  ")
// for(i =0;i<=10; i++){
//   console.log(`${n} x ${i} = ${n * i}`)
// }

// let v1,v2

// v1 = leia.questionInt("Digite seu primeior valor: \n")
// v2 = leia.questionInt("Digite seu primeior valor: \n")

// if(v1 < v2){
//   for(i = v1; i < v2; i++){
//     if(i % 3 == 0 && i % 5 == 0){
//       console.log(`\n ${i} é múltiplo de 3 e 5 \n`)
//     }
//   }
// }else{
//   console.log("Intervalo inválido!")
// }



// Escreva um algoritmo, que leia 10 números inteiros via teclado e mostre na tela quantos números são pares e quantos número são ímpares. Veja o exemplo abaixo:
let numeros = 0, par = 0,impar =0
for(i = 0; i<10; i++){
  numeros = leia.questionInt("Digite um número: ")
  if( numeros % 2 == 0){
    par++
  }else{
    impar++
  }
}

console.log(`Total de números pares: ${par}`)
console.log(`Total de números impares: ${impar}`)