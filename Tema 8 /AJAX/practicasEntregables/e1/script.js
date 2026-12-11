//Cogemos los elementos del HTML donde vamos a mostrar los datos
let imagen = document.getElementById("imagen");
let nombre = document.getElementById("nombre");
let apellido = document.getElementById("apellido");
let email = document.getElementById("email");
let direccion = document.getElementById("direccion");
let estado = document.getElementById("estado");
let errorPantalla = document.getElementById("error");

//El script se ejecuta al cargar la página, así que cada vez que se actualiza se pide otro usuario
fetch('https://randomuser.me/api/')
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

    })
    .then((data) => {

        
        let usuario = data.results[0];

        //En la imagen no se cambia el texto, se cambia la ruta (src)
        imagen.src = usuario.picture.large;
        imagen.alt = "Foto de " + usuario.name.first;

        nombre.textContent = "Nombre: " + usuario.name.first;
        apellido.textContent = "Apellido: " + usuario.name.last;
        email.textContent = "Email: " + usuario.email;

        //street es un objeto, por eso sacamos la calle y el número por separado
        direccion.textContent = "Dirección: " + usuario.location.street.name + ", " + usuario.location.street.number;
        estado.textContent = "Estado: " + usuario.location.state;

    })
    .catch(error => {
        errorPantalla.textContent = "Error al cargar los datos";
        console.log('Error en la petición', error);
    });
