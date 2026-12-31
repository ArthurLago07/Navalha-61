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
const botaoVoltar = document.querySelector("#botao-voltar");
const botaoContinuar = document.querySelector("#botao-continuar");
let passoAtual = 0;

function mostrarPasso(numero) {
  passos[passoAtual].hidden = true;
  itensPassos[passoAtual].removeAttribute("aria-current");

  passoAtual = numero;
  passos[passoAtual].hidden = false;
  itensPassos[passoAtual].setAttribute("aria-current", "step");

  botaoVoltar.hidden = passoAtual === 0;
  botaoContinuar.hidden = passoAtual === passos.length - 1;
  erro.textContent = "";
  passos[passoAtual].querySelector("legend").focus();
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const passo = passos[passoAtual];

  if (!passo.querySelector("input:checked")) {
    erro.textContent = passo.dataset.erro;
    return;
  }

  if (passoAtual < passos.length - 1) {
    mostrarPasso(passoAtual + 1);
  }
});

botaoVoltar.addEventListener("click", () => mostrarPasso(passoAtual - 1));

form.addEventListener("change", () => {
  erro.textContent = "";
});