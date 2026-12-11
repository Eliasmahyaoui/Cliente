/**Ej2: Usa la misma API: https://reqres.in/api/users?page=1. Recupera la lista de usuarios. 
Muestra el first_name y email de cada usuario en un elemento <ul>.*/

let lista = document.getElementById("lista");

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

        data.data.forEach(usuario => {
            console.log("El nombre es ", usuario.first_name,
                " y su email es ", usuario.email);

            //Creamos el li 
            let li = document.createElement("li");

            //A ese li le ponemos de texto el usuario
            li.textContent = "El nombre es " + usuario.first_name +
        
            " y su email es: " + usuario.email;

            //El li lo metemos en su padre lista 
            lista.appendChild(li);
        });


    })
    .catch(error => {
        console.log('Error en la peticion', error);
    })