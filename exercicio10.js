let quantidadeDeLitrosConsumidos
let preçoDoLitro
let valorTotal

quantidadeDeLitrosConsumidos=prompt("informe a quantidade de litros consumidos")
preçoDoLitro=prompt("informe o preço do litro")

quantidadeDeLitrosConsumidos=parseFloat(quantidadeDeLitrosConsumidos)
preçoDoLitro=parseFloat(preçoDoLitro)

valorTotal=quantidadeDeLitrosConsumidos*preçoDoLitro
alert("o valor total a ser pago é de " +valorTotal+" reais")
