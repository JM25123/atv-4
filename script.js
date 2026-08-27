const button = document.querySelector("button")
const inputCodigo = document.getElementById("codigo-identificacao")
const inputQuantidade = document.getElementById("quantidade")

button.addEventListener("click", calcularTroco)

function calcularValorPago() {
    const preco = inputPreco.valueAsNumber // 9
    const quantidade = inputQuantidade.valueAsNumber // 3
    const valor = inputValor.valueAsNumber // 20

    if (inputPreco.value === "" || inputQuantidade.value === "" || inputPreco.value === "") {
        alert("Digite um valor válido.")
        return
    }

    const totalCompra = preco * quantidade // 27

    if (valor >= totalCompra) {
        const troco = valor - totalCompra
        const trocoFormatado = troco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        paragrafoResultado.textContent = `Troco: ${trocoFormatado}`
    } else {
        const valorDevido = totalCompra - valor
        const valorDevidoFormatado = valorDevido.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        paragrafoResultado.textContent = `Dinheiro insuficiente. Faltam ${valorDevidoFormatado}`
    }
}