function pegarValores() {
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);

  return [n1, n2];
}

function somar() {
  const [n1, n2] = pegarValores();
  mostrarResultado(n1 + n2);
}

function subtrair() {
  const [n1, n2] = pegarValores();
  mostrarResultado(n1 - n2);
}

function multiplicar() {
  const [n1, n2] = pegarValores();
  mostrarResultado(n1 * n2);
}

function dividir() {
  const [n1, n2] = pegarValores();

  if (n2 === 0) {
    alert("Não pode dividir por zero!");
    return;
  }

  mostrarResultado(n1 / n2);
}

function mostrarResultado(valor) {
  document.getElementById("resultado").textContent =
    "Resultado: " + valor;
}
