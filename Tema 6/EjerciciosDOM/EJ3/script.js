/**Haz un programa que tenga 3 elementos <p> y al hacer clic sobre ellos desaparezcan (se 
oculten) y al hacer clic derecho (utilizar contextmenu) los elimine. También deberá tener un
botón “Reaparecer” que hará que aparezcan todos los elementos desaparecidos (pero no los 
eliminados). */

let boton= document.getElementById("reaparecer");

function ocultar(elemento) {
    elemento.style.display = 'none';
}

function eliminar(elemento) {
    elemento.remove();
}

const p = document.getElementsByTagName('p');

function reaparecer() {
    for (let i = 0; i < p.length; i++) {
        p[i].style.display = 'block';
    }
}

for (let i = 0; i < p.length; i++) {
    let parrafo = p[i];
    parrafo.addEventListener("click", function () {
        ocultar(parrafo)
    });
    parrafo.addEventListener("contextmenu", function () {
        eliminar(parrafo)
    });
}



document.addEventListener("contextmenu", (e) => {e.preventDefault()}); 
boton.addEventListener("click",reaparecer);


