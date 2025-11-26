let produtos = [
  {"produtos": "Lapis", "preco": 2},
  {"produtos": "Mochila", "preco": 80},
  {"produtos": "Caderno", "preco": 15},
]

console.log(produtos.filter(produto => produto.preco < 20))