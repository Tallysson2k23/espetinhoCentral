async function salvar() {
  const nome = nome.value;
  const preco = preco.value;
  const setor = setor.value;
  const estoque = estoque.value;

  await fetch("/produtos", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ nome, preco, setor, estoque })
  });

  carregar();
}

async function carregar() {
  const res = await fetch("/produtos");
  const dados = await res.json();

  lista.innerHTML = "";
  dados.forEach(p => {
    lista.innerHTML += `<li>${p.nome} - R$ ${p.preco}</li>`;
  });
}

carregar();
