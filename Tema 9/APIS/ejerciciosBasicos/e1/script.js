/** Cambia el color del fondo del sitio web según la latitud del usuario: Norte: Azul. Sur: 
Verde. Ecuador: Amarillo. */


var main = document.querySelector('main');

navigator.geolocation.getCurrentPosition((pos) => {
main.textContent =
`Latitud: ${pos.coords.latitude}, ` +
`Longitud: ${pos.coords.longitude}`;

if (pos.coords.latitude>0) {
    document.body.style.backgroundColor= "blue"; 
}else if(pos.coords.latitude<0){
    document.body.style.backgroundColor="green";
}else if(pos.coords.latitude==0){
    document.body.style.backgroundColor="yellow";
}
});