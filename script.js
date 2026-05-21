let contador = 0;
let total = 0;

const carrinho = document.querySelector("#carrinho");
// Agora selecionamos apenas os botões de adicionar usando a nova classe
const botoesAdicionar = document.querySelectorAll(".btn-adicionar");
const botaoFinalizar = document.querySelector("#btn-finalizar");

// Lógica de Adicionar ao Carrinho
botoesAdicionar.forEach(botao => {
    botao.addEventListener("click", () => {
        contador++;

        // pega o preço do produto
        const precoTexto = botao.parentElement.querySelector("p").innerText;
        const preco = Number(precoTexto.replace("R$ ", ""));

        total += preco;

        carrinho.innerText = `Carrinho: ${contador} itens | Total: R$ ${total}`;

        // Bônus 1
        alert("Produto adicionado!");

        // Bônus 3 (animação simples)
        botao.style.transform = "scale(0.9)";
        setTimeout(() => {
            botao.style.transform = "scale(1)";
        }, 100);
    });
});

// Lógica de Finalizar Compra
botaoFinalizar.addEventListener("click", () => {
    if (contador === 0) {
        alert("Seu carrinho está vazio! Adicione algum produto antes de finalizar.");
    } else {
        alert(`Compra finalizada com sucesso!\nTotal de itens: ${contador}\nValor pago: R$ ${total}`);
        
        // Reseta o carrinho após finalizar
        contador = 0;
        total = 0;
        carrinho.innerText = `Carrinho: 0 itens | Total: R$ 0`;
    }
});