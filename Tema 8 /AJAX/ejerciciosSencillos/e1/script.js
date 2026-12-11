/**Ej1: Usa fetch para obtener datos de una API pública y mostrarlos en la consola. Usa la API 
pública https://reqres.in/api/users?page=1. Haz una solicitud GET para obtener la lista de 
usuarios. Finalmente muestra el resultado en la consola (el objeto)*/


//Por defecto fetch utiliza Get asi que en opciones no hay que poner nada
fetch('https://reqres.in/api/users?page=1')
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

    })
    .then((data) => {
        console.log("Datos recibidos en la consola");
        console.log("Lista de usuarios:" , data.data);
    })
    .catch(error => {
        console.log('Error en la peticion', error);
    });