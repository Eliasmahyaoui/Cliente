/*Escribe una función esperar(ms) que devuelva una promesa que se cumpla cuando hayan pasado ms milisegundos. 
Utiliza setTimeout en su interior. Úsala para que el programa escriba «Empiezo», y dos segundos después,
«¡Listo!». Hazlo de dos formas: con then y con async/await.  */


function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}



function conThen() {
  console.log('Empiezo (then)');
  return esperar(2000).then(() => console.log('¡Listo! (then)'));
}



async function conAwait() {
  console.log('Empiezo (await)');
  await esperar(2000);
  console.log('¡Listo! (await)');
}

conThen().then(conAwait);



