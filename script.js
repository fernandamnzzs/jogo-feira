const palavrasOriginais = [
  "teclado", "memoria", "mouse", "logica",
  "robo", "programacao", "servidor", "cidadania", "navegador",
  "monitor", "aplicativo", "robotica", "computador", "roteador",
  "internet", "nuvem", "senha", "arquivo", "pasta",
  "tecnologia", "digital", "informatica", "plataforma", "interface",
  "rede", "criptografia", "servidor", "codigo"
];

let palavrasDisponiveis = [...palavrasOriginais];
let pontos = 0;
let tempoRestante = 10;
let intervalo;
let palavraAtual = "";

const palavraExibidaEl = document.getElementById("palavra-exibida");
const respostaEl = document.getElementById("resposta");
const feedbackEl = document.getElementById("feedback");
const pontosEl = document.getElementById("pontos");
const tempoEl = document.getElementById("tempo");

document.getElementById("btn-reiniciar").addEventListener("click", reiniciarJogo);

function inverter(str) {
  return str.split("").reverse().join("");
}

function finalizarJogo() {
  clearInterval(intervalo);

  document.getElementById("tela-jogo").classList.add("oculto");
  document.getElementById("tela-vitoria").classList.remove("oculto");
}

function reiniciarJogo() {
  pontos = 0;
  pontosEl.textContent = 0;
  tempoEl.textContent = 10;

  palavrasDisponiveis = [...palavrasOriginais];

  document.getElementById("tela-vitoria").classList.add("oculto");
  document.getElementById("tela-jogo").classList.remove("oculto");

  novaPalavra();
}

function novaPalavra() {
  if (pontos >= 7) {
    finalizarJogo();
    return;
  }

  if (palavrasDisponiveis.length === 0) {
    palavrasDisponiveis = [...palavrasOriginais];
  }

  clearInterval(intervalo);
  feedbackEl.textContent = "";
  respostaEl.value = "";
  respostaEl.disabled = false;

  // 🔥 Foco automático pro input (não precisa clicar!)
  respostaEl.focus();

  const index = Math.floor(Math.random() * palavrasDisponiveis.length);
  const palavraOriginal = palavrasDisponiveis[index];

  palavrasDisponiveis.splice(index, 1);

  const deveInverter = Math.random() < 0.7;

  palavraAtual = palavraOriginal;
  palavraExibidaEl.textContent = deveInverter
    ? inverter(palavraOriginal)
    : palavraOriginal;

  tempoRestante = 17;
  tempoEl.textContent = tempoRestante;

  intervalo = setInterval(() => {
    tempoRestante--;
    tempoEl.textContent = tempoRestante;

    if (tempoRestante <= 0) {
      clearInterval(intervalo);
      respostaEl.disabled = true;
      feedbackEl.textContent = `Tempo! Era: "${palavraAtual}"`;
      feedbackEl.className = "erro";

      setTimeout(novaPalavra, 2000);
    }
  }, 1000);
}

respostaEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    clearInterval(intervalo);
    respostaEl.disabled = true;

    const resposta = respostaEl.value.trim().toLowerCase();

    if (resposta === palavraAtual) {
      pontos++;
      feedbackEl.textContent = "✅ Acertou!";
      feedbackEl.className = "acerto";
    } else {
      feedbackEl.textContent = `❌ Errou! Era: "${palavraAtual}"`;
      feedbackEl.className = "erro";
    }

    pontosEl.textContent = pontos;

    if (pontos >= 7) {
      setTimeout(finalizarJogo, 800);
      return;
    }

    setTimeout(novaPalavra, 2000);
  }
});

novaPalavra();
