/*
Crie um programa que:
Receba um array com valores de vendas (incluindo duplicados).
Remova os valores repetidos.
Filtre apenas vendas acima de 150.
Calcule o total dessas vendas usando reduce().
Crie um clone do array original.
Exiba todos os resultados no console.
*/

let vendas = [120, 200, 120, 350, 200, 500,330];
let unicas = [...new Set(vendas)];
let filtradas = unicas.filter(valor => valor > 150);
let total = filtradas.reduce((acc, val) => acc + val, 0);
let clone = [...vendas];
console.log("Original:", vendas);
console.log("Sem duplicatas:", unicas);
console.log("Filtradas:", filtradas);
console.log("Total:", total);
console.log("Clone:", clone);

/*
Aqui está o que cada parte faz:
reduce: É um método que percorre o array "acumulando" os valores em uma única variável.
acc (acumulador): É a variável que guarda o resultado parcial da soma a cada passo.
val (valor): É o número atual do array que está sendo processado no momento.
acc + val: Define a lógica da operação (pegar o que já tenho e somar com o próximo item).
0: É o valor inicial do acumulador. Sem ele, o reduce começaria do primeiro item do array.

/* DIFERENÇA DE USAR REDUCE E USAR UM LAÇO DE REPETIÇÃO:
Com reduce, você define o valor de total de uma vez só. Com o for, você precisa declarar total com let porque o valor vai mudar a cada repetição.

EX: Usando FOR:
let total = 0; // O valor inicial (o "0" do reduce)
for (let i = 0; i < filtradas.length; i++) {
    total += filtradas[i]; // Soma o valor atual ao acumulador
}
*/