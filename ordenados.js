function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            // Se o elemento atual for maior 
            // que o próximo, troca
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90]));
// Dados pré-definidos para o exemplo
const listaDeNotas = [5, 2, 9, 1, 5];

////////////////////////

function insertionSort(arr) {
    console.log("Início:", arr);
    for (let i = 1; i < arr.length; i++) {
        let chave = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > chave) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = chave;
console.log(`Passo ${i} (inserindo ${chave}):`,[...arr]);
    }
    return arr;
}
const listaOrdenada = insertionSort(listaDeNotas);
console.log("Resultado Final:", listaOrdenada);

/////////////////////

// Dados para o exemplo
const notasDesordenadas = [10, 80, 30, 90, 40, 50, 70];

function quickSort(arr) {
    // Caso base: se a lista tem 0 ou 1 elemento, já está ordenada
    if (arr.length <= 1) {
        return arr;
    }

    let pivo = arr[arr.length - 1]; // Escolhendo o último como pivô
    let esquerda = [];
    let direita = [];

    console.log(`Analisando o pivô: ${pivo}`);

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivo) {
            esquerda.push(arr[i]);
        } else {
            direita.push(arr[i]);
        }
    }

    console.log(`  Menores que ${pivo}: [${esquerda}]`);
    console.log(`  Maiores que ${pivo}: [${direita}]`);

    // Recursão: ordena as metades e junta com o pivô no meio
    return [...quickSort(esquerda), pivo, ...quickSort(direita)];
}

const resultado = quickSort(notasDesordenadas);
console.log("Lista Final Ordenada:", resultado);