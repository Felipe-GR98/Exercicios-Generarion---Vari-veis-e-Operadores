const leia = require("readline-sync")
let numero, soma = 0
do{
  numero = leia.questionInt("Digite seu numero: ")
  if(numero > 0){
    soma =soma + numero
  }
}while(numero > 0)

  console.log(`A soma dos números digitados é de: ${soma}`)