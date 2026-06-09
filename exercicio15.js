let quantidadeDeUnidadesProduzidas
let custoPorUnidade
let custoTotalDeProducao

quantidadeDeUnidadesProduzidas=prompt("informe a quantidade de unidades produzidas")
custoPorUnidade=prompt("informe o custo por unidade")

quantidadeDeUnidadesProduzidas=parseFloat(quantidadeDeUnidadesProduzidas)
custoPorUnidade=parseFloat(custoPorUnidade)

custoTotalDeProducao=quantidadeDeUnidadesProduzidas*custoPorUnidade
alert("o custo total de produção é de " +custoTotalDeProducao+ " reais") 