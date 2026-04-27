function verificar() {
    let numero = Number(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (numero > 0) {
        resultado.innerHTML = "Número POSITIVO";
    } 
    else if (numero < 0) {
        resultado.innerHTML = "Número NEGATIVO";
    } 
    else {
        resultado.innerHTML = "O número é ZERO";
    }
}