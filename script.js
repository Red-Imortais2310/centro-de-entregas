// Mostra um alerta de apresentação
function mostrarAlerta() {
  alert("Em breve, você poderá acompanhar suas encomendas em tempo real!");
}

// Simulação de contador de encomendas
document.addEventListener("DOMContentLoaded", () => {
  const contadorEl = document.getElementById("numero-encomendas");
  if (contadorEl) {
    const numero = Math.floor(Math.random() * 100) + 1;
    contadorEl.textContent = numero;
  }
});

// Consulta de rastreio
function consultarRastreio(event) {
  if (event) event.preventDefault(); // Evita reload do form

  const input = document.getElementById("codigo-rastreio");
  const codigo = input.value.trim();

  const resultadoEl = document.getElementById("resultado-rastreio");

  if (!codigo) {
    resultadoEl.textContent = "⚠️ Por favor, insira um código de rastreio.";
    resultadoEl.style.color = "red";
  } else {
    resultadoEl.textContent = `🔍 Buscando informações para o código: ${codigo}...`;
    resultadoEl.style.color = "green";

    // Aqui no futuro pode integrar com API real
    setTimeout(() => {
      resultadoEl.textContent = `✅ Código ${codigo} localizado! (simulação)`;
    }, 2000);
  }
}


