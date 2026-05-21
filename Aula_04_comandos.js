
// FILTER
const numeros = [1, 2, 3, 4, 5];
const filtrados = numeros.filter(n => n % 2 === 0);
console.log(filtrados)
// filtrados é [2, 4]

//REDUCE
const soma = [1, 2, 3, 4].reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
console.log(soma)
// soma é 10

//CLONANDO ARRAY
const original = [1, 2, 3];
const clone = [...original];
console.log(clone)
// clone é [1, 2, 3] e é um novo array

// REMOVENDO REPETIÇÃO
const repetidos = [1, 2, 2, 3, 4, 4, 5];
const unicos = [...new Set(repetidos)];
console.log(unicos)
// unicos é [1, 2, 3, 4, 5]