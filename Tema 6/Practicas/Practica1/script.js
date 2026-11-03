/**Crea una página que tenga un texto que indique que al pulsar ALT+F12, se cambiará la imagen 
de fondo (background). El texto saldrá centrado en la página. La idea es que aparezca una pantalla 
negra con el texto y que hasta que el usuario no presione ALT+F12, el fondo no cambie. */


//Cogemos del html el id de la etiqueta
let texto = document.getElementById("texto");
let imagen = document.getElementById("imagen");

function cambiarColor(evento) {

    if (evento.type === "keypress" && evento.key === "b" && evento.ctrlKey) {
        let random= Math.floor(Math.random()*100);
        imagen.style.backgroundImage = "URL(https://picsum.photos/id/" + random + "/1000/1000)";
    }


}

document.addEventListener("keypress", cambiarColor);
