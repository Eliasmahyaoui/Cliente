/**Realiza una aplicación web que pida al usuario un número que represente el ID de un
producto. Al pulsar un botón, deben realizarse las siguientes acciones:
1. GET:
Llamar a https://dummyjson.com/products/{id} sustituyendo {id} por el número
introducido.
o Si la petición es correcta, mostrar en pantalla:
▪ el id
▪ el título del producto
▪ el precio
o Si el producto no existe (por ejemplo, letras o números fuera del rango), la
API devolverá un error y debe mostrarse el status correspondiente (404).
2. POST:
Con los datos obtenidos en el GET, hacer una petición POST a
https://httpbin.org/post enviando en el body un JSON con:
o id
o title
o price
La respuesta de esta API devuelve dentro de la propiedad json el mismo objeto
enviado. Debe mostrarse en la pantalla el title devuelto por el POST.
3. STATUS:
Si todo ha ido bien, mostrar 200.
Si hubo error en el GET, mostrar el código de error recibido (404, etc.).
El ejercicio puede resolverse con promesas o con async/await. */

//Cogemos los elementos del HTML
let numero = document.getElementById("numero");
let boton = document.getElementById("buscar");
let id = document.getElementById("id");
let titulo = document.getElementById("titulo");
let precio = document.getElementById("precio");
let tituloPost = document.getElementById("tituloPost");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {

    //Vaciamos los datos de la búsqueda anterior
    id.textContent = "";
    titulo.textContent = "";
    precio.textContent = "";
    tituloPost.textContent = "";
    resultado.textContent = "";

    //Leemos el valor dentro del evento, para coger lo que hay escrito al pulsar
    let valor = numero.value.trim();

    //Con el campo vacío la API devuelve todos los productos y no un 404, así que no hacemos la petición
    if (valor === "") {
        resultado.textContent = "Introduce un ID";
        return;
    }

    //1. GET: pedimos el producto
    fetch(`https://dummyjson.com/products/${valor}`)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error(`Status: ${response.status}`);
            }
        })
        .then(producto => {
            id.textContent = "ID: " + producto.id;
            titulo.textContent = "Título: " + producto.title;
            precio.textContent = "Precio: " + producto.price;

            //Del producto solo enviamos los tres datos que pide el enunciado
            const datos = {
                id: producto.id,
                title: producto.title,
                price: producto.price
            };

            //2. POST: con el return, el siguiente then recibe la respuesta de este fetch
            return fetch('https://httpbin.org/post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error(`Status: ${response.status}`);
            }
        })
        .then(data => {
            //La API devuelve lo que hemos enviado dentro de la propiedad json
            tituloPost.textContent = "Título devuelto: " + data.json.title;

            //3. STATUS: si llegamos aquí, las dos peticiones han ido bien
            resultado.textContent = "Status: 200";
        })
        .catch(error => {
            //Aquí llegan los errores del GET y del POST
            resultado.textContent = error.message;
            console.log("Error en la petición", error);
        });
});

