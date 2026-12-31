const form = document.querySelector("#form-comanda");
const resumoServico = document.querySelector("#resumo-servico");
const resumoBarbeiro = document.querySelector("#resumo-barbeiro");
const resumoTotal = document.querySelector("#resumo-total");

function atualizarResumo() {
    const servico = form.querySelector('input[ name="servico"]:checked');
    const barbeiro = form.querySelector('input[ name="barbeiro"]:checked');

    if (servico) {
        resumoServico.textContent = servico.value;
        resumoTotal.textContent = `R$ ${servico.dataset.preco}`;
    }

    if (barbeiro) {
        resumoBarbeiro.textContent = barbeiro.value;
    }
}

form.addEventListener("change", atualizarResumo);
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