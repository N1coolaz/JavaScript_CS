let produtos = [];
let valores = [];
let quantidades = [];

function adicionarProduto() {
    const nome = document.getElementById('produto').value;
    const preco = Number(document.getElementById('valor').value);
    const quantidade = Number(document.getElementById('quantidade').value);

    if (nome && preco > 0 && quantidade > 0) {
        produtos.push(nome);
        valores.push(preco);
        quantidades.push(quantidade);
        atualizarCarrinho();
        
        document.getElementById('produto').value = '';
        document.getElementById('valor').value = '';
        document.getElementById('quantidade').value = '';
    }
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista');
    const totalSpan = document.getElementById('total');

    lista.innerHTML = '';
    let total = 0;

    for (let i = 0; i < produtos.length; i++) {
        const item = document.createElement('li');
        item.textContent = `${produtos[i]} (${quantidades[i]}x) - R$ ${(valores[i] * quantidades[i]).toFixed(2)}`;

        const botao = document.createElement('button');
        botao.textContent = 'Remover';
        botao.onclick = () => removerProduto(i);

        item.appendChild(botao);
        lista.appendChild(item);

        total += valores[i] * quantidades[i];
    }

    totalSpan.textContent = total.toFixed(2);
}

function removerProduto(indice) {
    produtos.splice(indice, 1);
    valores.splice(indice, 1);
    quantidades.splice(indice, 1);
    atualizarCarrinho();
}
