/**Sobre el código anterior añade un manejo de errores utilizando catch y muestra un 
mensaje como "Error al cargar los datos" en la página si falla. Puedes verificar la propiedad 
response.ok para saber si la solicitud fue exitosa. Para probarlo modifica la url por una que 
no exista.*/


/**Ej2: Usa la misma API: https://reqres.in/api/users?page=1. Recupera la lista de usuarios. 
Muestra el first_name y email de cada usuario en un elemento <ul>.*/

let lista = document.getElementById("lista");

fetch('https://reqres.in/appi/users?page=1')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);

        } else {
            return response.json();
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
            li.textContent = "El nombre es " + usuario.first_name + " y su email es: " + usuario.email;

            //El li lo metemos en su padre lista 
            lista.appendChild(li);
        });


    })
    .catch(error => {
        let errorPantalla= document.createElement("li");
        errorPantalla.textContent= "Error al cargar los datos";
        lista.appendChild(errorPantalla);
        console.log("Error al cargar la pagina" , error);
    
    })