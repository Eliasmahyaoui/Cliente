/**La función descargar simula la descarga de un archivo y avisa mediante 
 * un callback que recibe dos parámetros: 
 * el error (o null si todo ha ido bien) y el contenido.  */

function descargar(nombre, callback) {

    setTimeout(() => {

        if (nombre === '') callback(Error('Nombre de archivo vacío'));

        else callback(null, 'contenido de ' + nombre);

    }, 1000);

}

descargar('a.txt', (error, a) => {

    if (error) {

        console.log('Error:', error.message);

    } else {

        console.log(a);

        descargar('b.txt', (error, b) => {

            if (error) {

                console.log('Error:', error.message);

            } else {

                console.log(b);

                descargar('c.txt', (error, c) => {

                    if (error) {

                        console.log('Error:', error.message);

                    } else {

                        console.log(c);

                        console.log('Descargas terminadas');

                    }

                });

            }

        });

    }

});

/**a) Escribe una función descargarP(nombre) que utilice descargar en su interior y devuelva una promesa.*/

function descargarP(nombre) {

    return new Promise((resolver, rechazar) => {
        descargar(nombre, (error, contenido) => {
            if (error) {
                rechazar(error);
            } else {
                resolver(contenido);
            }
        });
    });
}

/**b) Reescribe el proceso encadenando métodos then, con un único catch. */

function conThen() {
    descargarP('a.txt')
        .then((a) => {
            console.log(a);
            return descargarP('b.txt');
        })
        .then((b) => {
            console.log(b);
            return descargarP('c.txt');
        })
        .then((c) => {
            console.log(c);
            console.log('Descargas terminadas');
        })
        .catch((error) => {
            console.log('Error:', error.message);
        });
}

/*c) Reescríbelo otra vez con async/await y try..catch. */

async function conAwait() {
    try {
        const a = await descargarP('a.txt');
        console.log(a);
        const b = await descargarP('b.txt');
        console.log(b);
        const c = await descargarP('c.txt');
        console.log(c);
        console.log('Descargas terminadas');
    } catch (error) {
        console.log('Error:', error.message);
    }
}

/*Comprueba que el catch funciona cambiando 'b.txt' por una cadena vacía.  */

// Ejecuta solo una cada vez para que no se mezclen los mensajes en la consola
conThen();
// conAwait();