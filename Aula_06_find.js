let usuarios = [
  { nome: "Ana", idade: 22 },
  { nome: "Carlos", idade: 17 },
  { nome: "Maria", idade: 25 },
  { nome: "João", idade: 19 },
  { nome: "Lucas", idade: 16 }
];

let encontrado = usuarios.find(u => u.nome === "Maria");

let maiores = usuarios.filter(u => u.idade >= 18);

let porIdade = [...usuarios].sort((a, b) => a.idade - b.idade);

let porNome = [...usuarios].sort((a, b) => a.nome.localeCompare(b.nome));

console.log("Encontrado:", encontrado);
console.log("Maiores:", maiores);
console.log("Ordenado por idade:", porIdade);
console.log("Ordenado por nome:", porNome);