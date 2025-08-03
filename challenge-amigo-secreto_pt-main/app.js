let amigos = [];

function adicionarAmigo() {
  // Captura o valor do campo de entrada
  const input =
    document.getElementById("nome-amigo") ||
    document.querySelector("input#nome-amigo");
  if (!input) {
    alert("Campo de entrada não encontrado.");
    return;
  }
  const nome = input.value.trim();
  // Valida a entrada
  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }
  // Atualiza o array de amigos
  amigos.push(nome);
  // Limpa o campo de entrada
  input.value = "";
}

// Função para exibir os amigos na lista HTML
function exibirAmigos() {
  const lista =
    document.getElementById("listaAmigos") ||
    document.querySelector("#listaAmigos");
  if (!lista) return;
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Nenhum amigo disponível para sortear.");
    return;
  }
  const indice = Math.floor(Math.random() * amigos.length);
  const nomeSorteado = amigos[indice];
  const resultado =
    document.getElementById("resultado") ||
    document.querySelector("#resultado");
  if (resultado) {
    resultado.innerHTML = `<li>${nomeSorteado}</li>`;
  }
}
