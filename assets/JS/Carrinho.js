// Carrinho da pizzaria Borda De Ouro (projeto fictício / TCC).
// Os preços vêm do atributo data-preco de cada produto (em reais)
// e os valores são formatados em pt-BR (R$).

const formatarPreco = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const carrinhoItens = document.getElementById('carrinho-itens');
const carrinhoVazio = document.getElementById('carrinho-vazio');
const precoTotalEl = document.getElementById('carrinho-preco-total');
const btnFinalizar = document.getElementById('btn-finalizar');
const mensagemPedido = document.getElementById('mensagem-pedido');
const contadorCarrinho = document.getElementById('contador-carrinho');

function atualizarCarrinho() {
    const itens = carrinhoItens.querySelectorAll('.carrinho-item');
    let total = 0;
    let quantidadeTotal = 0;

    itens.forEach((item) => {
        const preco = parseFloat(item.dataset.preco);
        const quantidade = parseInt(item.querySelector('.carrinho-item-qtd').value, 10);
        total += preco * quantidade;
        quantidadeTotal += quantidade;
    });

    precoTotalEl.innerText = formatarPreco(total);
    contadorCarrinho.innerText = String(quantidadeTotal);
    carrinhoVazio.style.display = itens.length === 0 ? 'block' : 'none';
    btnFinalizar.disabled = itens.length === 0;
}

function adicionarAoCarrinho(produto) {
    const id = produto.dataset.id;
    const nome = produto.querySelector('.produto-nome').innerText;
    const preco = parseFloat(produto.dataset.preco);
    const imagemSrc = produto.querySelector('.produto-img').src;
    const imagemAlt = produto.querySelector('.produto-img').alt;

    // Itens com o mesmo nome (ex.: pizza e esfiha de frango) são
    // produtos diferentes: a comparação é pelo id, não pelo nome.
    const jaNoCarrinho = carrinhoItens.querySelector(`.carrinho-item[data-id="${id}"]`);
    if (jaNoCarrinho) {
        const inputQtd = jaNoCarrinho.querySelector('.carrinho-item-qtd');
        inputQtd.value = parseInt(inputQtd.value, 10) + 1;
        atualizarCarrinho();
        return;
    }

    const item = document.createElement('div');
    item.className = 'carrinho-item';
    item.dataset.id = id;
    item.dataset.preco = String(preco);
    item.innerHTML = `
        <img src="${imagemSrc}" width="72" height="72" alt="${imagemAlt}">
        <div class="carrinho-item-detalhes">
            <span class="carrinho-item-titulo">${nome}</span>
            <div class="seletor-quantidade">
                <i class="fa-solid fa-minus diminuir-qtd" role="button" aria-label="Diminuir quantidade"></i>
                <input type="text" value="1" class="carrinho-item-qtd" aria-label="Quantidade" disabled>
                <i class="fa-solid fa-plus aumentar-qtd" role="button" aria-label="Aumentar quantidade"></i>
            </div>
            <span class="carrinho-item-preco">${formatarPreco(preco)}</span>
        </div>
        <button class="btn-remover" type="button" aria-label="Remover ${nome} do carrinho">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    carrinhoItens.appendChild(item);

    item.querySelector('.btn-remover').addEventListener('click', () => {
        item.remove();
        atualizarCarrinho();
    });
    item.querySelector('.diminuir-qtd').addEventListener('click', () => {
        const inputQtd = item.querySelector('.carrinho-item-qtd');
        const novaQtd = parseInt(inputQtd.value, 10) - 1;
        if (novaQtd >= 1) {
            inputQtd.value = novaQtd;
            atualizarCarrinho();
        } else {
            item.remove();
            atualizarCarrinho();
        }
    });
    item.querySelector('.aumentar-qtd').addEventListener('click', () => {
        const inputQtd = item.querySelector('.carrinho-item-qtd');
        inputQtd.value = parseInt(inputQtd.value, 10) + 1;
        atualizarCarrinho();
    });

    atualizarCarrinho();
}

function finalizarPedido() {
    carrinhoItens.innerHTML = '';
    atualizarCarrinho();
    mensagemPedido.hidden = false;
    document.getElementById('carrinho').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    window.setTimeout(() => {
        mensagemPedido.hidden = true;
    }, 8000);
}

document.querySelectorAll('.btn-adicionar').forEach((botao) => {
    botao.addEventListener('click', () => {
        mensagemPedido.hidden = true;
        adicionarAoCarrinho(botao.closest('.produto'));
    });
});

btnFinalizar.addEventListener('click', finalizarPedido);

atualizarCarrinho();
