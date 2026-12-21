/**Practica 1 */
//creamos una pagina web

/*al estar 5 segundos en ella muestre una notificacion, 
al usuario para que visite un nuevo video */

const btn = document.getElementById("boton");
const p = document.getElementById("parrafo");
const contador = document.getElementById("contador");

// Devuelve una promesa que se cumple cuando pasan los ms indicados
function timeout(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

// Muestra la cuenta atrás en pantalla, esperando 1 segundo entre números
async function cuentaAtras(segundos) {
    for (let i = segundos; i > 0; i--) {
        contador.textContent = i;
        await timeout(1000);
    }
    contador.textContent = 0;
}

// Muestra el mensaje en la página y en la notificación
function notificar() {
    const mensaje = "¡Mira el nuevo vídeo!";
    p.textContent = mensaje;
    const n = new Notification(mensaje);

    // Al hacer clic en la notificación, vamos a la página del vídeo
    n.onclick = () => {
        window.focus();
        n.close();
        window.location.href = "video.html";
    };

    // se cierra a los 5 s
    timeout(5000).then(() => n.close());
}

// La cuenta empieza al entrar en la página
const espera = cuentaAtras(5);

if (Notification.permission === "granted") {
    // Ya dio permiso en otra visita: no hace falta el botón
    btn.hidden = true;
    espera.then(notificar);
} else {
    // Primero pedimos permiso al navegador para que pueda mostrar la noti
    btn.addEventListener("click", () => {
        Notification.requestPermission().then((resp) => {
            if (resp === "granted") {
                btn.hidden = true;
                espera.then(notificar);
            } else {
                p.textContent = "Permiso denegado";
            }
        });
    });
}
