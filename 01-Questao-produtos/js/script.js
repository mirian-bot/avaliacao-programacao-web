
const formulario = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");
const campoPesquisa = document.getElementById("pesquisa");

const totalProdutos = document.getElementById("totalProdutos");
const valorEstoque = document.getElementById("valorEstoque");

let produtos = [];

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const codigo = document.getElementById("codigo").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    if (!nome || !codigo || !categoria ||
        document.getElementById("preco").value === "" ||
        document.getElementById("quantidade").value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (preco < 0 || quantidade < 0 || !Number.isInteger(quantidade)) {
        alert("Informe um preço válido e uma quantidade inteira não negativa.");
        return;
    }

    const codigoExistente = produtos.some(function(produto) {
        return produto.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (codigoExistente) {
        alert("Já existe um produto cadastrado com esse código!");
        return;
    }

    const produto = {
        nome: nome,
        codigo: codigo,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade
    };

    produtos.push(produto);

    formulario.reset();

    atualizarTabela();
    atualizarIndicadores();
});

function atualizarTabela() {
    listaProdutos.innerHTML = "";

    const pesquisa = campoPesquisa.value.toLowerCase();

    const produtosFiltrados = produtos.filter(function(produto) {
        return produto.nome.toLowerCase().includes(pesquisa) ||
               produto.codigo.toLowerCase().includes(pesquisa);
    });

    if (produtosFiltrados.length === 0) {
        listaProdutos.innerHTML = `
            <tr>
                <td colspan="7">Nenhum produto encontrado.</td>
            </tr>
        `;
        return;
    }

    produtosFiltrados.forEach(function(produto) {
        const linha = document.createElement("tr");

        if (produto.quantidade < 5) {
            linha.style.backgroundColor = "#fff1f0";
        }

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.codigo}</td>
            <td>${produto.categoria}</td>
            <td>${produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
            <td>${produto.quantidade}</td>
            <td>${(produto.preco * produto.quantidade).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</td>
            <td>
                <button type="button" onclick="removerProduto('${produto.codigo}')">
                    Remover
                </button>
            </td>
        `;

        listaProdutos.appendChild(linha);
    });
}

function atualizarIndicadores() {
    totalProdutos.textContent = produtos.length;

    const valorTotal = produtos.reduce(function(total, produto) {
        return total + (produto.preco * produto.quantidade);
    }, 0);

    valorEstoque.textContent = valorTotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function removerProduto(codigo) {
    produtos = produtos.filter(function(produto) {
        return produto.codigo !== codigo;
    });

    atualizarTabela();
    atualizarIndicadores();
}

campoPesquisa.addEventListener("input", atualizarTabela);
