const button = document.getElementById("btn-calcular")
const inputP = document.getElementById("preco")
const inputQ = document.getElementById("quantidade")
const inputR = document.getElementById("dinheiro-recebido")
const paragrafoResultado = document.getElementById("troco")

button.addEventListener("click", calcularTroco)

function calcularTroco() {
    const numProduto = Number(inputP.value)
    const quantidadeProduto = Number(inputQ.value)
    const dinheiroRecebido = Number(inputR.value)

    const totalCompra = numProduto * quantidadeProduto

    if (numProduto == 1) {
        const totalCompra = 5 * quantidadeProduto
        paragrafoResultado.textContent = `Valor a pagar = ${troco.toFixed(2)}`
    } 
}

