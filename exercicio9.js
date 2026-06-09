let altura
let peso
let imc

altura=prompt("informe a altura em metros")
peso=prompt("informe o peso em kg")

altura=parseFloat(altura)
peso=parseFloat(peso)

imc=peso/altura**2
alert("o imc é de " +imc)