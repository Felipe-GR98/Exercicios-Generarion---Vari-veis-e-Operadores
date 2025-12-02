const leia = require("readline-sync")
// O usuario vai informar um nome na lista, e pode parar a hora que quiser.
// No final, exibir a lista
// let nomes = [], continuar, i = 0

// do{
//   nomes[i] = leia.question("Digite um nome: ")
//   i++
//   continuar = leia.keyInYNStrict("Quer adicionar mais algum nome :")
// }while(continuar)

// console.log(nomes)


// Elabore um algoritmo que leia 10 números inteiros e armazene em um vetor. Em seguida, mostre na tela:
// Todos os elementos dos índices ímpares do vetor 
// Todos os elementos do vetor que são números pares
// A Soma de todos os elementos do vetor
// A Média de todos os elementos do vetor, armazenada em uma variável do tipo real
let numero = [], par = [], impar = [] , soma= 0, media = 0

for( i = 0; i<10; i++){
  numero[i] =leia.questionInt("Digite um numero: ")
  if(numero[i] % 2 ==0){
    par[par.length] = numero[i]
  }else{
    impar[impar.length] = numero[i]
  }
}

for(i = 0 ;i < numero.length; i++){
  soma = soma +numero[i]
}

media = soma / numero.length

console.log(`Seus Números pares são ${par} \n`)
console.log(`Seus Números pares são ${impar}\n`)
console.log(`A soma dos números do vetor é: ${soma}\n`)
console.log(`A media desse Vetor é ${media}`)
