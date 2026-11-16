let inputNombre = document.getElementById("inputNombre");
let boton = document.getElementById("boton");
let saludar = document.getElementById("saludo");
let form= document.getElementById("form");


//Establecemos una cooke indicadole nombre, valor.y  dias de caducidad
function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}





//Funcion de guardarNombre

function guardarNombre() {
    let nombre = inputNombre.value;

    if (nombre == "") {
        alert("introduce un nombre");
        return;
    }

    //Ahora ese nombre lo guardamos en una cookie
    setCookie("username", nombre, 7);
}

//Escucha al hacer click en el boton de guardar lo que hay dentro de guardarNombre
boton.addEventListener("click", guardarNombre);



function getCookie(cname) {
    var name = cname + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}




//comprbamos si existe la cookie username 
function checkCookie() {
    var user = getCookie("username");
    if (user != "") {
        saludar.textContent="Bienvenido, " + user;
        form.style.display="none";
    } 
}

checkCookie();







