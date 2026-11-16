/**Ej3: Crea una función simulaProceso(exito) que devuelva una promesa. La promesa debe
resolverse con el mensaje "Proceso exitoso" si exito es true, y rechazarse con el mensaje
"Hubo un error" si exito es false. Prueba la función llamándola con un bloque then-catch y
con async-await usando tanto casos exitosos como casos fallidos.*/



function simularProceso(exito) {

    return promesa = new Promise((resolver, rechazar) => {
        // instrucciones de la tarea asíncrona
        if (exito) {
            resolver("Proceso exitoso");
        } else {
            rechazar(Error('Hubo un error'));
        }
    });


}


promesa
    .then((respuesta) => {
        console.log(respuesta);
    })
    .catch((error) => {
        console.log(error.message);
    });