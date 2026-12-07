const cardapioDados = [
    {
        id: 1,
        categoria: "Entradas & Petiscos",
        nome: "Queijo Coalho Assado na Brasa com Mel de Engenho",
        descricao: "Espetos de queijo coalho artesanal dourados na brasa com mel de engenho puro e orégano.",
        preco: 34.90,
        destaque: "Mais Pedido",
        porcao: "6 unidades"
    },
    {
        id: 2,
        categoria: "Entradas & Petiscos",
        nome: "Bolinho de Carne de Sol com Macaxeira",
        descricao: "Massa cremosa de macaxeira recheada com carne de sol desfiada na manteiga de garrafa.",
        preco: 38.90,
        destaque: "Crocante",
        porcao: "8 unidades"
    },
    {
        id: 3,
        categoria: "Entradas & Petiscos",
        nome: "Caldinho de Feijão Verde com Torresmo",
        descricao: "Caldo de feijão verde temperado com coentro fresco, torresmo pururuca e torradas.",
        preco: 22.90,
        destaque: "",
        porcao: "350 ml"
    },
    {
        id: 4,
        categoria: "Pratos Regionais",
        nome: "Carne de Sol Flor de Mandacaru",
        descricao: "500g de carne de sol na manteiga de garrafa com cebola roxa, baião de dois, macaxeira frita, paçoca e vinagrete.",
        preco: 118.90,
        destaque: "Carro-Chefe",
        porcao: "Serve 2 a 3 pessoas"
    },
    {
        id: 5,
        categoria: "Pratos Regionais",
        nome: "Arrumadinho Sertanejo Completo",
        descricao: "Feijão de corda verde, carne de sol em cubos acebolada, farofa de manteiga, vinagrete e queijo coalho.",
        preco: 89.90,
        destaque: "",
        porcao: "Serve 2 pessoas"
    },
    {
        id: 6,
        categoria: "Pratos Regionais",
        nome: "Escondidinho de Carne Seca com Nata",
        descricao: "Purê de macaxeira gratinado com queijo coalho e nata, recheado com carne seca desfiada.",
        preco: 84.90,
        destaque: "",
        porcao: "Serve 2 pessoas"
    },
    {
        id: 7,
        categoria: "Carnes na Brasa",
        nome: "Bode Assado na Brasa",
        descricao: "Cortes selecionados de bode assados na brasa com feijão tropeiro, arroz, macaxeira cozida e farofa.",
        preco: 109.90,
        destaque: "Clássico Sertanejo",
        porcao: "Serve 2 a 3 pessoas"
    },
    {
        id: 8,
        categoria: "Carnes na Brasa",
        nome: "Picanha na Brasa à Moda do Vale",
        descricao: "500g de picanha na chapa com alho dourado, baião de dois, batata rústica, farofa e vinagrete.",
        preco: 139.90,
        destaque: "",
        porcao: "Serve 2 a 3 pessoas"
    },
    {
        id: 9,
        categoria: "Peixes do São Francisco",
        nome: "Surubim na Brasa ao Molho de Camarão",
        descricao: "Postas de surubim do Rio São Francisco assadas na brasa ao molho de camarão, arroz, pirão e farofa de dendê.",
        preco: 134.90,
        destaque: "Do Velho Chico",
        porcao: "Serve 2 a 3 pessoas"
    },
    {
        id: 10,
        categoria: "Peixes do São Francisco",
        nome: "Moqueca Sertaneja de Surubim",
        descricao: "Preparada na panela de barro com leite de coco, dendê, pimentões e coentro. Acompanha arroz e pirão.",
        preco: 128.90,
        destaque: "",
        porcao: "Serve 2 pessoas"
    },
    {
        id: 11,
        categoria: "Acompanhamentos",
        nome: "Baião de Dois Cremoso",
        descricao: "Feijão de corda, arroz, queijo coalho, nata, bacon e cheiro-verde.",
        preco: 29.90,
        destaque: "",
        porcao: "400g"
    },
    {
        id: 12,
        categoria: "Acompanhamentos",
        nome: "Paçoca de Carne de Sol no Pilão",
        descricao: "Carne de sol desfiada batida no pilão com farinha torrada e cebola roxa.",
        preco: 26.90,
        destaque: "",
        porcao: "250g"
    },
    {
        id: 13,
        categoria: "Sobremesas",
        nome: "Cartola Pernambucana",
        descricao: "Banana-da-terra frita na manteiga com queijo manteiga, açúcar e canela.",
        preco: 24.90,
        destaque: "Clássico",
        porcao: "Individual"
    },
    {
        id: 14,
        categoria: "Sobremesas",
        nome: "Pudim com Calda de Rapadura",
        descricao: "Pudim tradicional finalizado com calda artesanal de rapadura.",
        preco: 19.90,
        destaque: "",
        porcao: "Individual"
    },
    {
        id: 15,
        categoria: "Bebidas",
        nome: "Jarra de Suco Regional (1 Litro)",
        descricao: "Sabores da região: Umbu, Cajá, Acerola, Goiaba ou Maracujá.",
        preco: 24.90,
        destaque: "Refrescante",
        porcao: "1 litro"
    },
    {
        id: 16,
        categoria: "Bebidas",
        nome: "Caipirinha de Umbu Artesanal",
        descricao: "Polpa fresca de umbu macerada com limão, açúcar e cachaça envelhecida.",
        preco: 22.90,
        destaque: "Especial da Casa",
        porcao: "350 ml"
    }
];

let categoriaSelecionada = "Todas";

document.addEventListener("DOMContentLoaded", () => {
    configurarMenuMobile();
    inicializarCardapio();
    configurarFormularioContato();
});

function configurarMenuMobile() {
    const botao = document.getElementById("btn-mobile");
    const menu = document.getElementById("menu-links");

    if (!botao || !menu) return;

    botao.addEventListener("click", () => {
        const aberto = menu.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", String(aberto));
    });
}

function inicializarCardapio() {
    const containerCategorias = document.getElementById("lista-categorias");
    const containerItens = document.getElementById("container-cardapio");
    const campoBusca = document.getElementById("busca-cardapio");
    const botaoLimpar = document.getElementById("btn-limpar-filtros");

    if (!containerCategorias || !containerItens) return;

    const params = new URLSearchParams(window.location.search);
    const categoriaUrl = params.get("categoria");
    if (categoriaUrl) {
        categoriaSelecionada = categoriaUrl;
    }

    renderizarBotoesCategoria(containerCategorias);
    filtrarERenderizarCardapio();

    if (campoBusca) {
        campoBusca.addEventListener("input", filtrarERenderizarCardapio);
    }

    if (botaoLimpar) {
        botaoLimpar.addEventListener("click", () => {
            categoriaSelecionada = "Todas";
            if (campoBusca) campoBusca.value = "";
            renderizarBotoesCategoria(containerCategorias);
            filtrarERenderizarCardapio();
        });
    }
}

function renderizarBotoesCategoria(container) {
    const categorias = ["Todas", ...new Set(cardapioDados.map(item => item.categoria))];

    container.innerHTML = categorias.map(cat => {
        const classeAtiva = cat === categoriaSelecionada ? "ativa" : "";
        return `<button type="button" class="btn-categoria ${classeAtiva}" data-categoria="${cat}">${cat}</button>`;
    }).join("");

    container.querySelectorAll(".btn-categoria").forEach(btn => {
        btn.addEventListener("click", () => {
            categoriaSelecionada = btn.dataset.categoria;
            renderizarBotoesCategoria(container);
            filtrarERenderizarCardapio();
        });
    });
}

function filtrarERenderizarCardapio() {
    const containerItens = document.getElementById("container-cardapio");
    const avisoVazio = document.getElementById("aviso-vazio");
    const campoBusca = document.getElementById("busca-cardapio");

    if (!containerItens) return;

    const termo = campoBusca ? campoBusca.value.toLowerCase().trim() : "";

    const itensFiltrados = cardapioDados.filter(item => {
        const bateCategoria = categoriaSelecionada === "Todas" || item.categoria === categoriaSelecionada;
        const bateTexto =
            item.nome.toLowerCase().includes(termo) ||
            item.descricao.toLowerCase().includes(termo) ||
            item.categoria.toLowerCase().includes(termo);
        return bateCategoria && bateTexto;
    });

    if (itensFiltrados.length === 0) {
        containerItens.innerHTML = "";
        if (avisoVazio) avisoVazio.style.display = "block";
        return;
    }

    if (avisoVazio) avisoVazio.style.display = "none";

    const agrupados = itensFiltrados.reduce((acc, item) => {
        if (!acc[item.categoria]) acc[item.categoria] = [];
        acc[item.categoria].push(item);
        return acc;
    }, {});

    containerItens.innerHTML = Object.entries(agrupados).map(([categoria, pratos]) => {
        const cardsHtml = pratos.map(prato => {
            const precoBR = prato.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
            const badgeHtml = prato.destaque
                ? `<span class="badge">${prato.destaque}</span>`
                : "";

            return `
                <article class="card">
                    <div class="card-corpo">
                        <div>
                            <div class="card-topo">
                                <h3>${prato.nome}</h3>
                                <span class="preco">${precoBR}</span>
                            </div>
                            <p style="margin-top: 8px; color: var(--texto-secundario); font-size: 0.92rem;">
                                ${prato.descricao}
                            </p>
                        </div>
                        <div class="card-rodape">
                            <span>Porção: ${prato.porcao}</span>
                            ${badgeHtml}
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        return `
            <div class="grupo-categoria">
                <h2 class="grupo-categoria-titulo">${categoria}</h2>
                <div class="grid-2">${cardsHtml}</div>
            </div>
        `;
    }).join("");
}

function configurarFormularioContato() {
    const form = document.getElementById("form-contato");
    const feedback = document.getElementById("feedback-form");

    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        if (!nome || !telefone || !email || !mensagem) {
            feedback.className = "feedback-form feedback-erro";
            feedback.style.display = "block";
            feedback.textContent = "Preencha todos os campos obrigatórios antes de enviar.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            feedback.className = "feedback-form feedback-erro";
            feedback.style.display = "block";
            feedback.textContent = "Digite um endereço de e-mail válido.";
            return;
        }

        feedback.className = "feedback-form feedback-sucesso";
        feedback.style.display = "block";
        feedback.innerHTML = `Mensagem enviada com sucesso! Obrigado, <strong>${nome}</strong>. Recebemos sua solicitação sobre <strong>${assunto}</strong> e retornaremos pelo telefone <strong>${telefone}</strong>.`;

        form.reset();
    });
}
