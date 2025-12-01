const leia = require("readline-sync")

let a,b,c,soma
console.log("\t\t\t\t\t<--------Exercicios 01-------->\n");
a = leia.questionInt("Digite o Primiero numero: \n")
b = leia.questionInt("Digite o segundo numero: \n")
c = leia.questionInt("Digite o terceiro numero: \n")

soma = a + b;

console.log(`A soma de a + b é : ${soma}`);


if( soma > c){
  console.log("A soma entra A e B é maior que C")
}else if(soma < c){
  console.log("A soma entra A e B é menor que C")
}else{
  console.log("A soma entra A e B é igual a C")
 }


console.log("\t\t\t\t\t<--------Exercicios 02-------->\n");

let nome, idade,jaDoou

nome = leia.question("Digite seu Nome: \n")
idade = leia.questionInt("Digite sua Idade: \n")
jaDoou = leia.questionInt("Se já doou sangue digite: \n 1 - sim \n 2 - nao\n")

if(idade >= 18 && idade < 60){
  console.log(`${nome} está apto(a) para doar sangue!\n`)
}else if(idade >= 60 && idade < 70 && jaDoou == 1 ){
  console.log(`${nome} está apto(a) para doar sangue!\n`)
}else{
  console.log(`${nome} não está apto(a) para doar sangue!\n`)
}