const data = [
  { nome: "Daniel", idade: 25 },
  { nome: "Maria", idade: 30 },
  { nome: "João", idade: 22 }
];


const lista = document.getElementById("minhalista");


const itens = data.map(item => {
  return `<li>${item.nome} - ${item.idade} anos</li>`;
});


lista.innerHTML = itens.join("");
