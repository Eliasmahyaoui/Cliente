/**Implementa una notificación en el navegador al hacer clic en un botón. Muestra la 
notificación con título, cuerpo y un ícono.*/



function noti() {

    new Notification(
        'Bienvenida', {
        body: 'Bienvenido Elias!',
        icon: 'weblogo.png',
    });

    const n =
        new Notification('¡Hola!');
    // se cierra a los 2 s
    setTimeout(() => n.close(),
        2000);

}
boton.addEventListener('click',noti);