let DistanciaPercorrida
let tempoGasto
let velocidadeMedia

DistanciaPercorrida=prompt("informe a distancia percorrida em km")
tempoGasto=prompt("informe o tempo gasto em horas")
DistanciaPercorrida=parseFloat(DistanciaPercorrida)
tempoGasto=parseFloat(tempoGasto)

velocidademedia=DistanciaPercorrida/tempoGasto
alert("a velocidade media é de " +velocidademedia+ "km/h")
