// app.js

// 1. Importar la librería lodash
const _ = require('lodash');

console.log("--- Ejecutando Proyecto Node.js ---");

// 2. Definir una lista de números desordenada
const numerosDesordenados = [5, 2, 8, 1, 4];
console.log(`Lista original: ${numerosDesordenados}`);

// 3. Usar una función de lodash para ordenar la lista
const numerosOrdenados = _.sortBy(numerosDesordenados);

// 4. Imprimir el resultado
console.log(`Lista ordenada (usando lodash): ${numerosOrdenados}`);

console.log(`\nVersión de Node.js: ${process.version}`);