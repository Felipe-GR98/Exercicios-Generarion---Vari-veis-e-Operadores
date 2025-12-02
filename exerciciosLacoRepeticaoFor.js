const leia = require("readline-sync")
// let n = leia.questionInt("Digite o numero um:  ")
// for(i =0;i<=10; i++){
//   console.log(`${n} x ${i} = ${n * i}`)
// }

let v1,v2

v1 = leia.questionInt("Digite seu primeior valor: \n")
v2 = leia.questionInt("Digite seu primeior valor: \n")

if(v1 < v2){
  for(i = v1; i < v2; i++){
    if(i % 3 == 0 && i % 5 == 0){
      console.log(`\n ${i} é múltiplo de 3 e 5 \n`)
    }
  }
}else{
  console.log("Intervalo inválido!")
}