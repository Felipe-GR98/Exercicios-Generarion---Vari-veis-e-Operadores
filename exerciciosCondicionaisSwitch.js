const leia = require("readline-sync")

console.log("\t\t\t\t\t<--------Exercicios 01-------->\n");

let produtos,quantidade

produtos = leia.questionInt("Seleciona o seu pedido: \n 1 - Cachorro Quente \n 2 - X-Salada\n 3 - X-Bacon\n 4 - Bauru\n 5 - Refrigerante\n 6 - Suco de laranja\n")

quantidade = leia.questionInt("Digite a quantidade Desejadado produto: \n")



switch(produtos){
  case 1:
    console.log(`Valor total a pagar : ${10.00 * quantidade}`)
    break
  case 2:
    console.log(`Valor total a pagar : ${15.00 * quantidade}`)
    break
  case 3:
    console.log(`Valor total a pagar : ${18.00 * quantidade}`)
    break
  case 4:
    console.log(`Valor total a pagar : ${12.00 * quantidade}`)
    break
  case 5:
    console.log(`Valor total a pagar : ${8.00 * quantidade}`)
    break
  case 6:
    console.log(`Valor total a pagar : ${13.00 * quantidade}`)
    break
  default:
    console.log("Selecione um produto Válido!")
}


console.log("\t\t\t\t\t<--------Exercicios 02-------->\n");

let nome,cargo,salario,novoSalario

nome = leia.question("Digite seu nome: ")

cargo = leia.questionInt("Seleciona o seu cargo: \n 1 - Gerente \n 2 - Vendedor\n 3 - Supervisor\n 4 - Motorista\n 5 - Estoquista\n 6 - Tecnico de TI\n")

salario = leia.questionFloat("Digite o seu salario: \n")


switch(cargo){
  case 1:
    console.log(` ${nome} \n Cargo: ${cargo} - Gerente \n ${novoSalario = salario +(0.1 * salario)}`)
    break
  case 2:
    console.log(` ${nome} \n Cargo: ${cargo} - Vendendor \n ${novoSalario = salario + (0.07 * salario)}`)
    break
  case 3:
    console.log(` ${nome} \n Cargo: ${cargo} - Supervisor \n ${novoSalario = salario + (0.09 * salario)}`)
    break
  case 4:
    console.log(` ${nome} \n Cargo: ${cargo} - Motorista \n ${novoSalario = salario + (0.06 * salario)}`)
    break
  case 5:
    console.log(` ${nome} \n Cargo: ${cargo} - Estoquista \n ${novoSalario = salario + (0.05 * salario)}`)
    break
  case 6:
    console.log(` ${nome} \n Cargo: ${cargo} - Tecnico de TI \n ${novoSalario = salario + (0.08* salario)}`)
    break
  default:
    console.log("Selecione um cargo Válido")
}