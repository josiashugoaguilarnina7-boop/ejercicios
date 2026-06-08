// EJERCICIO 1

function sumaDigitos(numero) {
    let digitos = [];
    let suma = 0;

    while (numero > 0) {
        let digito = numero % 10;
        digitos.push(digito);
        suma = suma + digito;
        numero = Math.floor(numero / 10);
    }

    return suma;
}

function calcular() {
    let numero = parseInt(document.getElementById("numero").value);

    let resultado = sumaDigitos(numero);

    document.getElementById("resultado").innerHTML =
        "La suma de los dígitos es: " + resultado;
}


// EJERCICIO 2

let datos = [];

function agregar() {

    let valor = document.getElementById("texto").value;

    datos.push(valor);

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    for (let i = 0; i < datos.length; i++) {

        let item = document.createElement("li");

        item.textContent = datos[i];

        lista.appendChild(item);
    }

    document.getElementById("texto").value = "";
}