// MEDIA 4 NUMEROS
/*Escrever no papel o algoritmo para:
Calcular média de 4 números.*/
function calcularMedia(numeros) {
  let soma = 0;
  for (let n of numeros) {
    soma += n;
  }
  return soma / numeros.length;
}
console.log(calcularMedia([5, 7, 9, 6]));

/* Criar uma função que:
Verifique se um número é par ou ímpar.
*/
function verificaParOuImpar(numero) {
  return numero % 2 === 0 ? "Par" : "Ímpar";
}
console.log(verificaParOuImpar(11));


/* Criar uma função que:
Receba um array de números.
Retorne apenas os números maiores que 5 usando filter().*/
function maioresQueCinco(numeros) {
  return numeros.filter(n => n > 5);
}
console.log(maioresQueCinco([2, 6, 8, 3, 10]));