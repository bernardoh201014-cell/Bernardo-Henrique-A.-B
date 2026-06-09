let HorasTrabalhadas
let ValorPagoPorHora
let Salario



HorasTrabalhadas=prompt("informe as horas trabalhadas")
ValorPagoPorHora=prompt("informe o valor pago por hora")

HorasTrabalhadas=parseFloat(HorasTrabalhadas)
ValorPagoPorHora=parseFloat(ValorPagoPorHora)


Salario=HorasTrabalhadas*ValorPagoPorHora
alert("o salario semanal do funcionario e de" +Salario+ "reais")
