/**Crea una página que muestre el número de visitas que has realizado en la página. La cookie 
que creas caducará en un mes. Si se visita la página más de 10 veces, el contador se pondrá 
a cero y se borrará la cookie existente.*/


// Guarda (o sobrescribe) una cookie que caduca dentro de "exdays" días
function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}


// Devuelve el valor de la cookie "cname", o "" si no existe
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


// Borra una cookie: la volvemos a guardar con una fecha ya pasada
function deleteCookie(cname) {
    document.cookie = cname + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/";
}


// Se ejecuta cada vez que se carga la página
function contarVisitas() {
    var valor = getCookie("visitas"); // texto: "" o "3", "4"...
    var visitas;

    if (valor == "") {
        visitas = 0; // primera vez: no hay cookie
    } else {
        visitas = parseInt(valor); // texto -> número
    }

    visitas++; // sumamos esta visita

    if (visitas > 10) {
        deleteCookie("visitas"); // más de 10: borramos la cookie
        visitas = 0; // y el contador vuelve a cero
    } else {
        setCookie("visitas", visitas, 30); // guardamos con caducidad de 1 mes
    }

    document.getElementById("contador").textContent = visitas;
}

contarVisitas();