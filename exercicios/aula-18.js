const produtos = [
{ produto: "mouse", valor: 200},
{ produto: "teclado", valor: 250},
{ produto: "monitor", valor: 800}
];
let limite = 700;
let indice = 0;

while (indice < produtos.length){
  const produtoAtual = produtos[indice];

  if (produtoAtual.valor < limite){
    console.log (produtoAtual.produto)
  }
   
    indice = indice + 1;
}