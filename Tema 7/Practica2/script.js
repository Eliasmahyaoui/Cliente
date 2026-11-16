/**Crea una función que reciba un número en milisegundos y genere un temporizador que 
escriba el texto "Tiempo concluido" cuando pasen esos milisegundos. 
Realmente la función no escribe, genera una promesa cuyo resultado es el texto nombrado. 
En caso de que no se cumpla la promesa, el resultado será el texto: "El tiempo no va bien". 
Se decidirá que la promesa no se ha cumplido cuando pase el doble de tiempo que el 
indicado. 
Crea un programa que invoque esta función (con 5 segundos) y escriba por pantalla 
(elemento HTML) los resultados de la promesa. */



function segundos(ms) {

    return new Promise((resolver, rechazar) => {

        // Alarma 1: a los ms milisegundos se cumple la promesa
        setTimeout(() => {
            resolver("Tiempo concluido");
        }, ms);

        // Alarma 2: al doble de tiempo se rechaza
        // (si la alarma 1 ya sonó, esto no tiene ningún efecto)
        setTimeout(() => {
            rechazar(Error("El tiempo no va bien"));
        }, ms * 2);

    });

}


let salida = document.getElementById("resultado");

segundos(3000)
    .then((respuesta) => {
        salida.textContent = respuesta;
    })
    .catch((error) => {
        salida.textContent = error.message;
    });