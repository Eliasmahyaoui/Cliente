/** Usa AJAX para enviar datos a un servidor. Usa el endpoint https://reqres.in/api/users.
Envía un objeto JSON con un name y un job usando el método POST. Muestra la respuesta
del servidor en la consola. Usa el método fetch con las opciones method y body */

const datos = {
    name: 'Elias',
    job: 'programador'
};
//API de prueba,los datos no se guardan realmente pero obtienes una respuesta simulada
fetch('https://reqres.in/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then(data => {
        console.log('Respuesta del servidor:', data);
    })
    .catch(error => {
        console.error('Error en la petición:', error);
    });