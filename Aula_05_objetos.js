// ➤ Objetos Aninhados
let pessoa = {
  nome: "Carlos",
  endereco: {
    rua: "Rua A",
    cidade: "São Paulo"
  }
};
console.log(pessoa.endereco.cidade);
// ➤ Lista de Objetos
let produtos = [
  { nome: "Notebook", preco: 3500, quantidade: 5 },
  { nome: "Mouse", preco: 150, quantidade: 20 }
];
console.log(produtos[0].nome); //Notebook
// ➤ Funções manipulando objetos - ADICIONANDO TECLADO A LISTA ACIMA
function adicionarProduto(lista, produto) {
  lista.push(produto);
}
adicionarProduto(produtos, { nome: "Teclado", preco: 250, quantidade: 10 });
console.log(produtos);
// ➤ Exercicio
let categoria = {
  nome: "Eletrônicos",
  produtos: [
    { nome: "Celular", preco: 2000 },
    { nome: "Tablet", preco: 1500 }
  ]
};
console.log(categoria);
categoria.produtos.push({ nome: "Smartwatch", preco: 800 });
console.log(categoria);