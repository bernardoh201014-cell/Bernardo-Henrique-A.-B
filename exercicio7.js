let preçoDoProduto
let reaisEmDesconto
let Desconto

preçoDoProduto=prompt ("informe o preço do produto")
reaisEmDesconto=prompt("informe o valor do desconto em reais")

preçoDoProduto=parseFloat(preçoDoProduto)
reaisEmDesconto=parseFloat(reaisEmDesconto)

Desconto=(reaisEmDesconto/preçoDoProduto)*100
alert("o desconto é de " +Desconto + "%")