/**Crea una página que muestre el número de visitas que has realizado en la página. La cookie 
que creas caducará en un mes. Si se visita la página más de 10 veces, el contador se pondrá 
a cero y se borrará la cookie existente.*/


function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}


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


function deleteCookie(cname) {
    document.cookie = cname + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/";
}


function contarVisitas() {
    var valor = getCookie("visitas"); 
    var visitas;

    if (valor == "") {
        visitas = 0; 
    } else {
        visitas = parseInt(valor); 
    }

    visitas++; 

    if (visitas > 10) {
        deleteCookie("visitas"); 
    } else {
        setCookie("visitas", visitas, 30); 
    }

    document.getElementById("contador").textContent = visitas;
}

contarVisitas();