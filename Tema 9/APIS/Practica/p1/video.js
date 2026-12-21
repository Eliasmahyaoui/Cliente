const video = document.getElementById("video");
const duracion = document.getElementById("duracion");

// Clic izquierdo: si está parado se reproduce, y si no, se para
video.addEventListener("click", () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

// Clic derecho: muestra la duración total
video.addEventListener("contextmenu", (evento) => {
    // Evita que salga el menú del navegador
    evento.preventDefault();

    // duration está en segundos, y es NaN hasta que se cargan los datos del vídeo
    if (isNaN(video.duration)) {
        duracion.textContent = "El vídeo todavía se está cargando";
        return;
    }

    const total = Math.floor(video.duration);
    const minutos = Math.floor(total / 60);
    const segundos = total % 60;
    duracion.textContent = `Duración total: ${minutos} minutos y ${segundos} segundos`;
});
