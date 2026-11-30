'use strict';
const menuBtn=document.querySelector('#menuBtn');
const menu=document.querySelector('#menu');
menuBtn.addEventListener('click',()=>{const aberto=menu.classList.toggle('aberto');menuBtn.setAttribute('aria-expanded',String(aberto));});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('aberto');menuBtn.setAttribute('aria-expanded','false');}));
document.querySelector('#ano').textContent=new Date().getFullYear();
const form=document.querySelector('#formContato');
const retorno=document.querySelector('#retorno');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const nome=form.elements.nome.value.trim();
 const email=form.elements.email.value.trim();
 const assunto=form.elements.assunto.value;
 const mensagem=form.elements.mensagem.value.trim();
 const emailValido=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 if(nome.length<3){retorno.textContent='Informe um nome com pelo menos 3 caracteres.';form.elements.nome.focus();return;}
 if(!emailValido){retorno.textContent='Informe um e-mail válido.';form.elements.email.focus();return;}
 if(!assunto){retorno.textContent='Selecione um assunto.';form.elements.assunto.focus();return;}
 if(mensagem.length<10){retorno.textContent='A mensagem precisa ter pelo menos 10 caracteres.';form.elements.mensagem.focus();return;}
 retorno.textContent=`Obrigado, ${nome}! Mensagem validada com sucesso. Este formulário é demonstrativo e não envia dados.`;
 form.reset();
});
// Tema: Idolos do Sao Paulo
// Entrada: dados dos jogadores, busca e filtro.
// Processamento: classificar, filtrar e contar.
// Saida: cards dos jogadores e resumo na pagina.

const idolos = [
    { id: 1, nome: "Rogério Ceni", posicao: "Goleiro" },
    { id: 2, nome: "Raí", posicao: "Meia" },
    { id: 3, nome: "Careca", posicao: "Atacante" },
    { id: 4, nome: "Müller", posicao: "Atacante" },
    { id: 5, nome: "Lugano", posicao: "Zagueiro" },
    { id: 6, nome: "Kaká", posicao: "Meia" }
];

const favoritos = new Set();

const listaIdolos = document.querySelector("#listaIdolos");
const buscaIdolos = document.querySelector("#buscaIdolos");
const filtroPosicao = document.querySelector("#filtroPosicao");
const resumoIdolos = document.querySelector("#resumoIdolos");

// Classifica os jogadores pela posicao
function classificarJogador(posicao) {
    switch (posicao) {
        case "Goleiro":
            return "Proteção do gol";
        case "Zagueiro":
            return "Defesa";
        case "Meia":
            return "Meio-campo";
        default:
            return "Ataque";
    }
}

// Filtra os jogadores
function filtrarIdolos() {
    const busca = buscaIdolos.value.toLowerCase();
    const posicao = filtroPosicao.value;

    return idolos.filter(jogador =>
        jogador.nome.toLowerCase().includes(busca) &&
        (posicao === "todos" || jogador.posicao === posicao)
    );
}

// Atualiza o resumo
function atualizarResumo(jogadores) {
    let total = 0;

    for (const jogador of jogadores) {
        total++;
    }

    const quantidadeFavoritos = idolos.reduce(
        (soma, jogador) => soma + Number(favoritos.has(jogador.id)), 0
    );

    let situacao;

    if (total === 0) {
        situacao = "Nenhum jogador encontrado";
    } else if (total === 1) {
        situacao = "1 jogador encontrado";
    } else {
        situacao = total + " jogadores encontrados";
    }

    resumoIdolos.textContent =
        situacao + " | Favoritos: " + quantidadeFavoritos;
}

// Cria os cards dos jogadores
function mostrarIdolos() {
    const jogadores = filtrarIdolos();
    listaIdolos.textContent = "";

    const cards = jogadores.map(jogador => {
        const card = document.createElement("article");
        card.className = "card";

        const titulo = document.createElement("h3");
        titulo.textContent = jogador.nome;

        const descricao = document.createElement("p");
        descricao.textContent = jogador.posicao +
            " - " + classificarJogador(jogador.posicao);

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-favorito";
        botao.dataset.id = jogador.id;

        const marcado = favoritos.has(jogador.id);

        botao.textContent = marcado ? "Favoritado" : "Favoritar";
        botao.setAttribute("aria-pressed", String(marcado));

        card.append(titulo, descricao, botao);

        return card;
    });

    let i = 0;

    while (i < cards.length) {
        listaIdolos.appendChild(cards[i]);
        i++;
    }

    atualizarResumo(jogadores);
}

// Delegacao de eventos dos favoritos
listaIdolos.addEventListener("click", event => {
    const botao = event.target.closest(".btn-favorito");

    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.id);

    if (favoritos.has(id)) {
        favoritos.delete(id);
    } else {
        favoritos.add(id);
    }

    botao.textContent = favoritos.has(id) ? "Favoritado" : "Favoritar";
    botao.setAttribute("aria-pressed", String(favoritos.has(id)));
    atualizarResumo(filtrarIdolos());
});

// Eventos de busca e filtro
buscaIdolos.addEventListener("input", mostrarIdolos);
filtroPosicao.addEventListener("change", mostrarIdolos);

// Exibe os jogadores ao abrir a pagina
mostrarIdolos();

