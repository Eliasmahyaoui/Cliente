/**El siguiente programa debería escribir el nombre del usuario y, un segundo después, 
 * cuántos pedidos tiene. Sin embargo, contiene tres errores. 
 * Encuéntralos y corrígelos.  */

function obtenerUsuario() {

    return new Promise((resolver) => {

        setTimeout(() => resolver({
            nombre: 'Ana',
            id: 7
        }), 1000);

    });

}



function obtenerPedidos(usuario) {

    return new Promise((resolver, rechazar) => {

        setTimeout(() => {

            if (usuario.id > 0) resolver(['libro', 'teclado']);

            else rechazar(Error('Usuario no válido'));

        }, 1000);

    });

}



obtenerUsuario()

    .then((usuario) => {
        //ERRROR 3: las comillas son 
        console.log(`Usuario: ${usuario.nombre}`);
        //ERROR 2: faltaba el return 
        return obtenerPedidos(usuario);

    })

    .then((pedidos) => {

        console.log('Número de pedidos: ' + pedidos.length);

    })
    //Error 3 falta el catch
    .catch((error) => {
        console.log(error.message);
    });