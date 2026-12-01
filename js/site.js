// Recupera o carrinho salvo e ignora dados inválidos do armazenamento local.
let carrinho = [];

try {
    carrinho = JSON.parse(localStorage.getItem("carrinhoCasaHardware")) || [];
    if (!Array.isArray(carrinho)) carrinho = [];
} catch (erro) {
    carrinho = [];
}

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

// Insere o cabeçalho e o rodapé compartilhados pelas páginas.
function montarEstrutura() {
    document.getElementById("bannerTopo").innerHTML = `
        <div class="banner-topo">
            <img class="banner-topo-desktop" src="img/banners/topo.png" alt="Hardware, computadores e periféricos">
            <img class="banner-topo-celular" src="img/banners/topo-celular.png" alt="Hardware, computadores e periféricos">
        </div>`;
    document.getElementById("cabecalho").innerHTML = `<header>
            <div class="limite cabecalho-linha">
                <a href="index.html" class="marca">
                    <img src="img/identidade/logo.png" alt="Logo da Casa do Hardware">
                </a>
                <div class="busca-visual">
                    <input type="text" placeholder="Buscar produtos" disabled>
                </div>
                <a class="link-extra" href="cadastro.html">Cadastro</a>
                <a class="link-extra" href="equipe.html">Funcionários</a>
                <a href="carrinho.html" class="link-carrinho" aria-label="Carrinho">
                    <img src="img/carrinho/papai-noel-carrinho.png" alt="">
                    <div class="contador-treno">
                        <img src="img/carrinho/treno.png" alt="">
                        <span class="numero-treno">
                            <strong id="contadorCarrinho">0</strong>
                        </span>
                    </div>
                </a>
            </div>
            <div class="faixa-navegacao">
                <nav class="limite navegacao">
                    <a href="catalogo.html">Todos os produtos</a>
                    <a href="catalogo.html#placas-video">Hardware</a>
                    <a href="catalogo.html#monitores">Monitores e notebooks</a>
                    <a href="catalogo.html#teclados">Periféricos</a>
                    <a href="catalogo.html#cadeiras-gamer">Espaço gamer</a>
                </nav>
            </div>
        </header>`;

    document.getElementById("rodape").innerHTML = `
        <footer>
            <div class="limite rodape-grid">
                <div>
                    <a href="index.html" class="marca-rodape">
                        <img src="img/identidade/logo.png" alt="Logo da Casa do Hardware">
                    </a>
                    <p>Loja virtual de tecnologia e acessórios.</p>
                </div>
                <div>
                    <h2>Páginas</h2>
                    <p><a href="index.html">Início</a></p>
                    <p><a href="catalogo.html">Produtos</a></p>
                    <p><a href="carrinho.html">Carrinho</a></p>
                </div>
                <div>
                    <h2>Projeto</h2>
                    <p><a href="equipe.html">Funcionários</a></p>
                    <p><a href="cadastro.html">Cadastro</a></p>
                </div>
            </div>
        </footer>`;
}

function atualizarContador() {
    let total = 0;
    carrinho.forEach(function (item) {
        total += item.quantidade;
    });
    document.getElementById("contadorCarrinho").textContent = total;
}

function salvarCarrinho() {
    localStorage.setItem("carrinhoCasaHardware", JSON.stringify(carrinho));
    atualizarContador();
}

function adicionar(id) {
    let produto = produtos.find(function (p) {
        return p.id === id;
    });
    let item = carrinho.find(function (p) {
        return p.id === id;
    });
    if (!produto) return;
    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: 1,
        });
    }
    salvarCarrinho();
    let aviso = document.getElementById("aviso");
    if (aviso) aviso.textContent = "Produto adicionado ao carrinho.";
    if (document.getElementById("listaCarrinho")) mostrarCarrinho();
}

function cartaoProduto(produto) {
    let antigo = `<p class="preco-antigo"></p>`;
    if (produto.precoOriginal) antigo = `<p class="preco-antigo">${moeda(produto.precoOriginal)}</p>`;
    return `
        <div class="produto">
            <img src="${produto.imagem}" alt="Produto ${produto.id}">
            <div class="produto-texto">
                <p class="categoria-produto">${produto.categoria}</p>
                <h3>${produto.nome}</h3>
                ${antigo}
                <p class="preco">${moeda(produto.preco)} <span>no Pix</span></p>
                <p class="parcelamento">ou ${produto.parcelamento}</p>
                <button type="button" onclick="adicionar(${produto.id})">Adicionar ao carrinho</button>
            </div>
        </div>`;
}

function mostrarVitrines() {
    let primeira = document.getElementById("vitrineInicial");
    let segunda = document.getElementById("vitrineMais");
    if (!primeira || !segunda) return;
    let categoriasPrimeira = ["Placas de vídeo", "Processadores", "Monitores", "Notebooks"];
    let categoriasSegunda = ["Teclados", "Mouses", "Headsets", "Cadeiras gamer"];
    categoriasPrimeira.forEach(function (categoria) {
        let produto = produtos.find(function (p) {
            return p.categoria === categoria;
        });
        if (produto) primeira.innerHTML += cartaoProduto(produto);
    });
    categoriasSegunda.forEach(function (categoria) {
        let produto = produtos.find(function (p) {
            return p.categoria === categoria;
        });
        if (produto) segunda.innerHTML += cartaoProduto(produto);
    });
}

function mostrarCategoria(id, categoria) {
    let area = document.getElementById(id);
    if (!area) return;
    let quantidade = 0;
    produtos.forEach(function (produto) {
        if (produto.categoria === categoria && quantidade < 4) {
            area.innerHTML += cartaoProduto(produto);
            quantidade++;
        }
    });
}

function mostrarCatalogo() {
    if (!document.getElementById("catalogoProdutos")) return;
    mostrarCategoria("gradePlacasVideo", "Placas de vídeo");
    mostrarCategoria("gradeProcessadores", "Processadores");
    mostrarCategoria("gradePlacasMae", "Placas-mãe");
    mostrarCategoria("gradeMemoria", "Memória RAM");
    mostrarCategoria("gradeSsd", "SSD");
    mostrarCategoria("gradeFontes", "Fontes");
    mostrarCategoria("gradeCoolers", "Coolers");
    mostrarCategoria("gradeKits", "Kits");
    mostrarCategoria("gradeHd", "HD");
    mostrarCategoria("gradeMonitores", "Monitores");
    mostrarCategoria("gradeNotebooks", "Notebooks");
    mostrarCategoria("gradeTeclados", "Teclados");
    mostrarCategoria("gradeMouses", "Mouses");
    mostrarCategoria("gradeHeadsets", "Headsets");
    mostrarCategoria("gradeCadeiras", "Cadeiras gamer");
}

// Atualiza os itens exibidos e recalcula o subtotal do carrinho.
function mostrarCarrinho() {
    let lista = document.getElementById("listaCarrinho");
    if (!lista) return;
    let resumo = document.getElementById("resumoCarrinho");
    lista.innerHTML = "";
    resumo.innerHTML = "";
    let subtotalGeral = 0;
    if (carrinho.length === 0) {
        lista.innerHTML = `
            <div class="carrinho-vazio">
                <h2>Seu carrinho está vazio</h2>
                <p>Escolha produtos no catálogo para montar seu pedido.</p>
                <a href="catalogo.html">Ver produtos</a>
            </div>`;
        return;
    }
    carrinho.forEach(function (item) {
        let subtotal = item.preco * item.quantidade;
        let produto = produtos.find(function (p) {
            return p.id === item.id;
        });
        let imagem = produto ? produto.imagem : item.imagem;
        let imagemProduto = imagem ? `<img src="${imagem}" alt="Produto ${item.id}">` : "";
        subtotalGeral += subtotal;
        lista.innerHTML += `
            <div class="item-carrinho">
                ${imagemProduto}
                <div>
                    <h3>${item.nome}</h3>
                    <p>${moeda(item.preco)} por unidade</p>
                    <p>Subtotal: ${moeda(subtotal)}</p>
                </div>
                <div class="quantidade">
                    <button type="button" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <strong>${item.quantidade}</strong>
                    <button type="button" onclick="alterarQuantidade(${item.id}, 1)">+</button>
                    <button type="button" onclick="remover(${item.id})">Remover</button>
                </div>
            </div>`;
    });
    resumo.innerHTML = `
        <h2>Resumo do pedido</h2>
        <p>Subtotal no Pix: ${moeda(subtotalGeral)}</p>
        <p class="total">Total no Pix: ${moeda(subtotalGeral)}</p>
        <button type="button" onclick="finalizarCompra()">Finalizar pedido de demonstração</button>
        <img class="imagem-finalizar" src="img/carrinho/formas-pagamento.png" alt="Formas de pagamento">
        <button type="button" class="limpar" onclick="limparCarrinho()">Limpar carrinho</button>
        <img class="imagem-limpar" src="img/carrinho/parceiros.png" alt="Logotipos de Itaú, Bradesco, UMC e Nubank">`;
}

function alterarQuantidade(id, valor) {
    let item = carrinho.find(function (p) {
        return p.id === id;
    });
    if (item) {
        item.quantidade += valor;
        if (item.quantidade <= 0) {
            remover(id);
            return;
        }
    }
    salvarCarrinho();
    mostrarCarrinho();
}

function remover(id) {
    carrinho = carrinho.filter(function (item) {
        return item.id !== id;
    });
    salvarCarrinho();
    mostrarCarrinho();
}

function limparCarrinho() {
    if (confirm("Deseja realmente limpar o carrinho?")) {
        carrinho = [];
        salvarCarrinho();
        mostrarCarrinho();
    }
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione produtos antes de finalizar.");
        return;
    }
    let total = 0;
    let quantidade = 0;
    carrinho.forEach(function (item) {
        total += item.preco * item.quantidade;
        quantidade += item.quantidade;
    });
    localStorage.setItem("ultimoPedidoCasaHardware", JSON.stringify({ total: total, quantidade: quantidade }));
    carrinho = [];
    salvarCarrinho();
    window.location.href = "finalizacao.html";
}

function mostrarFinalizacao() {
    let area = document.getElementById("pedidoFinalizado");
    if (!area) return;
    let pedido = null;
    try {
        pedido = JSON.parse(localStorage.getItem("ultimoPedidoCasaHardware"));
    } catch (erro) {
        pedido = null;
    }
    if (!pedido || !pedido.total) {
        area.innerHTML = `
            <h1>Nenhum pedido finalizado</h1>
            <p>Adicione produtos ao carrinho para começar.</p>
            <a class="voltar-catalogo" href="index.html">Voltar à página inicial</a>`;
        return;
    }
    area.innerHTML = `
        <p class="finalizacao-etapa">PEDIDO CONCLUÍDO</p>
        <h1>Seu pedido foi finalizado!</h1>
        <p>Obrigado por escolher a Casa do Hardware.</p>
        <div class="finalizacao-total">
            <p>Resumo do pedido</p>
            <p>Produtos: ${pedido.quantidade}</p>
            <p>Total no Pix</p>
            <strong>${moeda(pedido.total)}</strong>
        </div>
        <a class="voltar-catalogo" href="index.html">Voltar à página inicial</a>`;
}

function salvarCadastro() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let cidade = document.getElementById("cidade").value;
    if (!nome || !email || !cidade) {
        alert("Preencha nome, e-mail e cidade.");
        return;
    }
    localStorage.setItem("nomeCasaHardware", nome);
    localStorage.setItem("emailCasaHardware", email);
    localStorage.setItem("cidadeCasaHardware", cidade);
    window.location.href = "resultado.html";
}

function mostrarCadastro() {
    if (!document.getElementById("resultadoNome")) return;
    document.getElementById("resultadoNome").textContent = "Nome: " + localStorage.getItem("nomeCasaHardware");
    document.getElementById("resultadoEmail").textContent = "E-mail: " + localStorage.getItem("emailCasaHardware");
    document.getElementById("resultadoCidade").textContent = "Cidade: " + localStorage.getItem("cidadeCasaHardware");
}

montarEstrutura();
atualizarContador();
mostrarVitrines();
mostrarCatalogo();
mostrarCarrinho();
mostrarFinalizacao();
mostrarCadastro();
