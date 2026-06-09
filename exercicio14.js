let quantidadeDeIngressosVendidos
let valorDoIngresso
let valorTotalArrecadado
quantidadeDeIngressosVendidos=prompt("informe a quantidade de ingressos vendidos")
valorDoIngresso=prompt("informe o valor do ingresso")
quantidadeDeIngressosVendidos=parseFloat(quantidadeDeIngressosVendidos)
valorDoIngresso=parseFloat(valorDoIngresso)

valorTotalArrecadado=quantidadeDeIngressosVendidos*valorDoIngresso
alert("o valor total arrecadado é de " +valorTotalArrecadado+ " reais")