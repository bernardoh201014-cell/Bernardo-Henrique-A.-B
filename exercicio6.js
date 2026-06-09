let quantidadeDeDiasDeAluguel
let ValorPagoPorDia
let Total


quantidadeDeDiasDeAluguel=prompt("informe a quantidade de dias de alguel do carro")
ValorPagoPorDia=prompt("informe o valor pago por dia do aluguel")

quantidadeDeDiasDeAluguel=parseFloat(quantidadeDeDiasDealguel)
ValorPagoPorDia=parseFloat(ValorPagoPorDia)

Total=quantidadeDeDiasDeAluguel*ValorPagoPorDia
alert("o valor total a ser pago e de " +Total+ "reais")
