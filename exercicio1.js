let distanciaPercorrida 
let combustivelEmLitros
let consumoMedio

distanciaPercorrida=prompt("digite a distancia percorrida em km")
combustivelEmLitros=prompt("digite o combustivel gasto em litros")


distanciaPercorrida=parseFloat(distanciaPercorrida)
combustivelEmLitros=parseFloat(combustivelEmLitros)

consumoMedio=distanciaPercorrida/combustivelEmLitros
alert("o consumo medio do veiculo e de "+consumoMedio+"km/L")

