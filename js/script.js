const form = document.querySelector("#form-comanda");
const listaDias = document.querySelector("#dias");
const listaHoras = document.querySelector("#horas");
const horasVazio = document.querySelector("#horas-vazio");
const resumoServico = document.querySelector("#resumo-servico");
const resumoBarbeiro = document.querySelector("#resumo-barbeiro");
const resumoHorario = document.querySelector("#resumo-horario");
const resumoTotal = document.querySelector("#resumo-total");

function criarDias() {
  const data = new Date();

  if (data.getHours() >= 19) {
    data.setDate(data.getDate() + 1);
  }

  while (listaDias.children.length < 6) {
    if (data.getDay() !== 0) {
      const semana = data.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
      const diaMes = data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

      listaDias.insertAdjacentHTML("beforeend", `
        <label class="bloco">
          <input type="radio" name="dia" value="${semana}, ${diaMes}" data-tempo="${data.getTime()}">
          <span class="bloco-titulo">${semana}</span>
          <span>${diaMes}</span>
        </label>
      `);
    }

    data.setDate(data.getDate() + 1);
  }
}

function criarHoras(tempo) {
  const agora = new Date();
  const data = new Date(Number(tempo));
  const ehHoje = data.toDateString() === agora.toDateString();

  listaHoras.innerHTML = "";
  horasVazio.hidden = true;

  for (let hora = 9; hora <= 19; hora++) {
    const passou = ehHoje && hora <= agora.getHours();
    const ocupado = (data.getDate() + hora) % 4 === 0;

    listaHoras.insertAdjacentHTML("beforeend", `
      <label class="bloco">
        <input type="radio" name="hora" value="${hora}h" ${passou || ocupado ? "disabled" : ""}>
        <span>${hora}h</span>
      </label>
    `);
  }
  
  if (!listaHoras.querySelector("input:enabled")) {
    listaHoras.innerHTML = "";
    horasVazio.textContent = "Esse dia já lotou. Escolha outro.";
    horasVazio.hidden = false;
  }
}

function atualizarResumo() {
  const servico = form.querySelector('input[name="servico"]:checked');
  const barbeiro = form.querySelector('input[name="barbeiro"]:checked');
  const dia = form.querySelector('input[name="dia"]:checked');
  const hora = form.querySelector('input[name="hora"]:checked');

  if (servico) {
    resumoServico.textContent = servico.value;
    resumoTotal.textContent = `R$ ${servico.dataset.preco}`;
  }

  if (barbeiro) {
    resumoBarbeiro.textContent = barbeiro.value;
  }

  if (dia) {
    resumoHorario.textContent = hora ? `${dia.value}, às ${hora.value}` : dia.value;
  }
}

form.addEventListener("change", (evento) => {
  if (evento.target.name === "dia") {
    criarHoras(evento.target.dataset.tempo);
  }

  atualizarResumo();
});

criarDias();
atualizarResumo();


const passos = form.querySelectorAll(".passo");
const itensPassos = document.querySelectorAll(".comanda-passos li");
const erro = document.querySelector("#erro-comanda");
const carimbo = document.querySelector("#carimbo");
const botaoVoltar = document.querySelector("#botao-voltar");
const botaoContinuar = document.querySelector("#botao-continuar");
const camposPorPasso = [["servico"], ["barbeiro"], ["dia", "hora"], ["nome"]];
let passoAtual = 0;

function mostrarPasso(numero) {
  passos[passoAtual].hidden = true;
  itensPassos[passoAtual].removeAttribute("aria-current");

  passoAtual = numero;
  passos[passoAtual].hidden = false;
  itensPassos[passoAtual].setAttribute("aria-current", "step");

  const ultimoPasso = passoAtual === passos.length - 1;
  botaoVoltar.hidden = passoAtual === 0;
  botaoContinuar.textContent = ultimoPasso ? "Abrir WhatsApp" : "Continuar";
  erro.textContent = "";
  carimbo.hidden = true;
  passos[passoAtual].querySelector("legend").focus();
}

function passoCompleto() {
  const dados = new FormData(form);

  return camposPorPasso[passoAtual].every((campo) => {
    const valor = dados.get(campo);
    return valor && valor.trim() !== "";
  });
}

function abrirWhatsApp() {
  const nome = new FormData(form).get("nome").trim();
  const mensagem = [
    "Fala, Navalha 61! Quero agendar:",
    "",
    `Nome: ${nome}`,
    `Serviço: ${resumoServico.textContent} (${resumoTotal.textContent})`,
    `Barbeiro: ${resumoBarbeiro.textContent}`,
    `Dia e hora: ${resumoHorario.textContent}`,
  ].join("\n");

  window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!passoCompleto()) {
    erro.textContent = passos[passoAtual].dataset.erro;
     if (passoAtual === passos.length - 1) {
      form.elements.nome.focus();
    }
     return;
  }

  if (passoAtual < passos.length - 1) {
    mostrarPasso(passoAtual + 1);
    return;
  }

  carimbo.hidden = false;
  abrirWhatsApp();
});

botaoVoltar.addEventListener("click", () => mostrarPasso(passoAtual - 1));

form.addEventListener("input", () => {
  erro.textContent = "";
  carimbo.hidden = true;
});

const observador = new IntersectionObserver((secoes) => {
  secoes.forEach((secao) => {
    const link = document.querySelector(`.menu a[href="#${secao.target.id}"]`);

    if (secao.isIntersecting) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}, { rootMargin: "-45% 0px -55% 0px" });

document.querySelectorAll(".secao").forEach((secao) => observador.observe(secao));