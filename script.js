function calcular() {
  const base = Number(document.getElementById("base").value);
  const mult = Number(document.getElementById("mult").value);

  if (!base || !mult) {
    document.getElementById("resultado").innerText = "Preencha todos os campos";
    return;
  }

  const total = base * mult;
  document.getElementById("resultado").innerText =
    "Resultado: $" + total.toLocaleString("pt-BR");
}
