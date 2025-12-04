const leia = require("readline-sync")

let idade,menorDe21 = 0,maiorDe50 = 0

idade = leia.questionInt("Digite a sua idade: ")

while(idade > 0){
  if(idade < 21){
    menorDe21++
  }else if(idade > 50){
    maiorDe50++
  }else{
    console.log("Você tem entra 21 e 50 anos")
  }
  idade = leia.questionInt("Digite a sua idade: ")
}
console.log(`Total de pessoas menores de 21 anos: ${menorDe21}`)
console.log(`Total de pessoas maiores de 50 anos: ${maiorDe50}`)