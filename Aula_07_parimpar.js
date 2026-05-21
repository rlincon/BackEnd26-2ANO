function verificarParOuImpar(numero) {
    return numero % 2 === 0 ? "Par" : "Ímpar";
}
const valorDefinido = 42; 
const resultado = verificarParOuImpar(valorDefinido);
console.log(`O valor ${valorDefinido} é: ${resultado}`);


// A estrutura condicional direta
const x = 25; 
if (x % 2 === 0) {
    console.log("O número " + x + " é Par.");
} else {
    console.log("O número " + x + " é Ímpar.");
}