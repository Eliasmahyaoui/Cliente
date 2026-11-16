/**Escribe una función tirarDado() que devuelva una promesa. Pasado un segundo, la promesa debe: 
cumplirse con un número entero al azar entre 1 y 6, o bien rechazarse con un error con el mensaje 
«Ha salido un 1: pierdes» si el número es un 1. Consume la promesa con then y catch: 
si se cumple, escribe «Has sacado un N»; si se rechaza, escribe el mensaje del error. 
Añade un finally que escriba «Fin de la tirada». 
Pista: Math.floor(Math.random() * 6) + 1 genera un entero entre 1 y 6.  */


function tirarDado() {
    return promesa = new Promise((resolver, rechazar) => {

        setTimeout(() => {
            resolver('Resuelvo en 1s');
        }, 1000);

        let random = Math.floor(Math.random() * 5 + 1);
        // instrucciones de la tarea asíncrona
        if (random > 1) {
            resolver("Has sacado " + random);
        } else if (random === 1) {
            rechazar(Error('Ha salido un 1, pierdes!'));
        } else {
            resolver("");
        }


    });
}

tirarDado()
    .then((respuesta) => {
        console.log(respuesta);
    })
    .catch((error) => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Fin de la tirada!");
    });