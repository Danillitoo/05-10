// Calcula o total (quantidade x preço) na página de checkout.
var inputQuantidade = document.querySelector("#qtd");
var outputTotal = document.querySelector("#total");
var precoTexto = document.querySelector("#preco");

function formataReal(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function atualizaTotal() {
    var preco = parseFloat(precoTexto.textContent.replace("R$", "").replace(",", ".").trim());
    var quantidade = parseInt(inputQuantidade.value, 10) || 0;
    outputTotal.value = formataReal(quantidade * preco);
}

if (inputQuantidade && outputTotal && precoTexto) {
    inputQuantidade.addEventListener("input", atualizaTotal);
}

// Site de demonstração: o formulário não envia nada para servidor nenhum.
var formulario = document.querySelector("#form-checkout");
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var aviso = document.querySelector("#aviso-demo");
        if (aviso) aviso.hidden = false;
    });
}
