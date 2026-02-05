async function carregarMesas() {
  const res = await fetch("/mesas");
  const mesas = await res.json();

  const painel = document.getElementById("painel");
  painel.innerHTML = "";

  mesas.forEach(m => {
    const div = document.createElement("div");
    div.className = `mesa ${m.status}`;
    div.innerText = "Mesa " + m.numero;

    div.onclick = () => mudarStatus(m.id, m.status);
    painel.appendChild(div);
  });
}

async function mudarStatus(id, status) {
  if (status === "livre") {
    await fetch(`/mesas/${id}/abrir`, { method: "POST" });
  } else {
    await fetch(`/mesas/${id}/fechar`, { method: "POST" });
  }
  carregarMesas();
}

carregarMesas();
