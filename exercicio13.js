let perimetro
let comprimento
let largura


largura=prompt("informe a largura do terreno")
comprimento=prompt("informe o comprimento do terreno")
largura=parseFloat(largura)
comprimento=parseFloat(comprimento)

perimetro=2*(largura+comprimento)
alert("o perimetro do terreno é de " +perimetro+ " metros")