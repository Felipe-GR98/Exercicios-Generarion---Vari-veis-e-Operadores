const leia = require("readline-sync");

console.log("\t\t\t\t\t<--------Exercicios 01-------->\n");

let salario = leia.questionInt("Digite seu salario: \n");
let abono = leia.questionInt("Digite seu abono: \n");
let novoSalario = salario + abono;
console.log(novoSalario,"\n");

console.log("\t\t\t\t\t<--------Exercicios 02-------->\n");

let nota1,nota2,nota3,nota4,media;

nota1 = leia.questionInt("Digite sua nota1 : \n");
nota2 = leia.questionInt("Digite sua nota2 : \n");
nota3 = leia.questionInt("Digite sua nota3 : \n");
nota4 = leia.questionInt("Digite sua nota4 : \n");

media = (nota1+nota2+nota3+nota4)/4;

console.log(`a sua media é de: ${media}\n `);

console.log("\t\t\t\t\t<--------Exercicios 03-------->\n");

let salarioBruto,adicionalNoturno,horaExtra,desconto,salarioLiquido

salarioBruto = leia.questionInt("Digite seu salario Bruto: \n");
adicionalNoturno = leia.questionInt("Digite seu adicional nortuno: \n");
horaExtra = leia.questionInt("Digite sua hora extra: \n");
desconto = leia.questionInt("Digite o Desconto: \n");

salarioLiquido = (salarioBruto+adicionalNoturno+(horaExtra*5))-desconto;

console.log(`seu salario liquido é de: ${salarioLiquido} \n`);

console.log("\t\t\t\t\t<--------Exercicios 04-------->\n");

let n1,n2,n3,n4,diferenca

n1 = leia.questionFloat("Digite o valor do seu produto1:\n ");
n2 = leia.questionFloat("Digite o valor do seu produto2:\n ");
n3 = leia.questionFloat("Digite o valor do seu produto3:\n ");
n4 = leia.questionFloat("Digite o valor do seu produto4:\n ");


diferenca = (n1*n2) - (n3*n4)

console.log(`A diferança entrs os produtos é de : ${diferenca}\n`)


console.log("\t\t\t\t\t<-------Fim Exercicios😁------->\n");