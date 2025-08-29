const tabela = document.querySelector("#tabela-produtos tbody");
const resumoEstoque = document.getElementById("resumo-estoque");

// Carregar produtos
async function carregarProdutos() {
  const resposta = await fetch("http://localhost:3000/produtos");
  const produtos = await resposta.json();

  tabela.innerHTML = "";
  let total = 0;

  produtos.forEach(produto => {
    total += produto.quantidade;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td>R$ ${produto.preco.toFixed(2)}</td>
      <td>${produto.quantidade}</td>
      <td>${produto.data}</td>
      <td><button onclick="removerProduto(${produto.id})">Remover</button></td>
    `;
    tabela.appendChild(tr);
  });

  resumoEstoque.textContent = `Total em Estoque: ${total}`;
}

// Adicionar produto
document.getElementById("produto-form").addEventListener("submit", async e => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const preco = parseFloat(document.getElementById("preco").value);
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const data = document.getElementById("data").value;

  try {
    const resposta = await fetch("http://localhost:3000/produtos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, preco, quantidade, data })
    });

    if (!resposta.ok) throw new Error("Erro ao adicionar produto");

    e.target.reset();
    carregarProdutos();
  } catch (erro) {
    alert("Erro: " + erro.message);
    console.error(erro);
  }
});

// Remover produto
async function removerProduto(id) {
  await fetch(`http://localhost:3000/produtos/${id}`, { method: "DELETE" });
  carregarProdutos();
}

carregarProdutos();
