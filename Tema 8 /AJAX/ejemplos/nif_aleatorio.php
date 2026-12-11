<?php
header("Content-Type: application/json"); // Establece el tipo de contenido como JSON
header("Access-Control-Allow-Origin: *"); // Permite solicitudes desde cualquier origen (CORS)

// Genera un array de números aleatorios
$numerosAleatorios = [];
for ($i = 0; $i < 10; $i++) {
    $numerosAleatorios[] = rand(1, 100); // Genera números entre 1 y 100
}

// Devuelve el resultado como JSON
echo json_encode($numerosAleatorios);
