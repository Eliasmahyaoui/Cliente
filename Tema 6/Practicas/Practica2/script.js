/**Muestra una página en la que muestre un formulario con dos campos: email y password, con un 
botón para enviar el formulario. check
Se quiere que la aplicación valide que el email y password sean válidos una vez se pierde el foco 
del campo y de lo contrario, muestren un mensaje de error indicando el formato esperado.
Los formatos son:
- Para el email: xxxx@yyyy.zzzz
- Para el password: un texto de longitud entre 8 y 10 caracteres. 
No hace falta hacer CSS. No puntúa lo bonita que sea la página.
Los mensajes de error se eliminarán cuando el usuario entre a modificar de nuevo el campo.
El botón de enviar no funcionará si las validaciones no son correctas (ponedlo en gris mientras 
no sean correctas).*/


//Cogemos los ids del formulario 
let email = document.getElementById("email");
let password = document.getElementById("password");
let boton = document.getElementById("boton");
let mensaje = document.getElementById("mensaje");



//creamos la funcion con el evento blur

function validarEmail() {

    const regex = /^[a-z]{4}@[a-z]{4}\.{1}[a-z]{4}$/;

    if (regex.test(email.value)) {
        return true;
    } else {
         errorEmail.textContent = "Email incorrecto o no tiene @  o " + "un ." + " o supera los 4 caracteres";
         
    }

}


function validarPassword() {
    if (password.value.length >= 8 && password.value.length <= 10) {
        return true;
    } else {
        errorPassword.textContent = "La contraseña debe tener una longitud de 8 a 10 caracteres";
    }
}


email.addEventListener("blur", validarEmail);
password.addEventListener("blur", validarPassword);


function labelEmail(evento) {

    if (evento.type == "click") {
        errorEmail.textContent = "";
    }


}

function labelPassword(evento) {
    if (evento.type === "click") {
        errorPassword.textContent = "";
    }

}

email.addEventListener("click", labelEmail);
password.addEventListener("click", labelPassword);

//funcion de boton enviar
function enviar(){
    if (validarEmail() && validarPassword()) {
        mensaje.textContent="Usuario iniciado correctamente";
    
    }else{
        return false;
    }
}

console.log(validarEmail());

boton.addEventListener("click", enviar);