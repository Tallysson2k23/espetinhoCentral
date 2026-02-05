async function entrar() {
  const login = document.getElementById("login").value;
  const senha = document.getElementById("senha").value;

  const res = await fetch("/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ login, senha })
  });

  const data = await res.json();

  if (data.sucesso) {
    document.getElementById("msg").innerText =
      "Bem-vindo " + data.usuario.nome;
  } else {
    document.getElementById("msg").innerText =
      data.mensagem;
  }
}
