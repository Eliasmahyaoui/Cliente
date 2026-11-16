/**Con la función esperar(ms) y async/await, escribe una función semaforo(ciclos) que simule un semáforo en la consola: */





 esperar = new Promise((resolver) => {

    //escribe ROJO y espera 3 segundos, 
    setTimeout(() => {
        resolver('ROJO');
    }, 3000);
});
let promesa3 = new Promise((resolver) => {

    //escribe VERDE y espera 2 segundos,
    setTimeout(() => {
        resolver('VERDE');
    }, 2000);
});

let promesa4 = new Promise((resolver) => {
    //escribe AMBAR y espera 1 segundo,
    setTimeout(() => {
        resolver('AMBAR');
    }, 1000);
});


async function semaforo(ciclos) {
    let mensaje1 = await promesa1;
    console.log(mensaje1);
    let mensaje2 = await promesa2;
    console.log(mensaje2);
    let mensaje3 = await promesa3;
    console.log(mensaje3);
    let mensaje4 = await promesa4;
    console.log(mensaje4);
}




//y repite el ciclo tantas veces como indique el parámetro. 

//Llama a semaforo(2) y, cuando termine, escribe «Semáforo apagado».  */

semaforo(2);