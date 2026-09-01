const button = document.getElementById("btn-calcular")
const inputCodigo = document.getElementById("codigo-identificacao")
const inputQuantidade = document.getElementById("quantidade")
const paragrafoResultado = document.getElementById("resultado")

const precos = {
    1: 5.00,
    2: 3.50,
    3: 4.80,
    4: 8.90,
    5: 7.32
}

button.addEventListener("click", () => {
    const codigo = inputCodigo.value
    const quantidade = inputQuantidade.value

    if (precos[codigo] && quantidade > 0) {
        const total = precos[codigo] * quantidade
        paragrafoResultado.textContent = `Valor a pagar: R$ ${total.toFixed(2)}`
    } else {
        paragrafoResultado.textContent = "Código ou quantidade inválida."
    }
})