const form = document.querySelector("#form-comanda");
const resumoServico = document.querySelector("#resumo-servico");
const resumoTotal = document.querySelector("#resumo-total");

function atualizarResumo() {
    const servico = form.querySelector('input[ name="servico"]:checked');

    if (servico) {
        resumoServico.textContent = servico.value;
        resumoTotal.textContent = `R$ ${servico.dataset.preco}`;
    }
}

form.addEventListener("change", atualizarResumo);
atualizarResumo();