const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector(".menu");

function alternarMenu() {
    menu.classList.toggle("aberto");
}

botaoMenu.addEventListener("click", alternarMenu);

function marcarPaginaAtual() {
    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
    const linksMenu = document.querySelectorAll(".menu a");

    linksMenu.forEach(function (link) {
        if (link.getAttribute("href") === paginaAtual) {
            link.classList.add("ativo");
        }
    });
}

function atualizarAnoRodape() {
    const ano = document.querySelector("#ano");
    ano.textContent = new Date().getFullYear();
}

function digitarTexto() {
    const elemento = document.querySelector(".texto-digitando");
    if (!elemento) return;

    const frases = ["Estudante de Engenharia de Software", "Futuro Desenvolvedor", "Apaixonado por tecnologia"];
    let indiceFrase = 0;
    let indiceLetra = 0;
    let apagando = false;

    function escrever() {
        const fraseAtual = frases[indiceFrase];

        if (apagando) {
            indiceLetra--;
        } else {
            indiceLetra++;
        }

        elemento.textContent = fraseAtual.substring(0, indiceLetra);

        let velocidade = apagando ? 50 : 100;

        if (!apagando && indiceLetra === fraseAtual.length) {
            apagando = true;
            velocidade = 1500;
        } else if (apagando && indiceLetra === 0) {
            apagando = false;
            indiceFrase = (indiceFrase + 1) % frases.length;
            velocidade = 400;
        }

        setTimeout(escrever, velocidade);
    }

    escrever();
}

function animarHabilidades() {
    const barras = document.querySelectorAll(".barra-progresso");

    barras.forEach(function (barra) {
        barra.style.width = barra.dataset.nivel + "%";
    });
}

function mostrarDetalheHobby(botao) {
    const detalhe = botao.parentElement.querySelector(".hobby-detalhe");
    detalhe.classList.toggle("escondido");

    if (detalhe.classList.contains("escondido")) {
        botao.textContent = "Saiba mais";
    } else {
        botao.textContent = "Mostrar menos";
    }
}

function configurarHobbies() {
    const botoesHobby = document.querySelectorAll(".botao-hobby");

    botoesHobby.forEach(function (botao) {
        botao.addEventListener("click", function () {
            mostrarDetalheHobby(botao);
        });
    });
}

marcarPaginaAtual();
atualizarAnoRodape();
digitarTexto();
setTimeout(animarHabilidades, 300);
configurarHobbies();
