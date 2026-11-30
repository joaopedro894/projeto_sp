
# São Paulo FC — Tradição Tricolor

## Descrição do projeto

Projeto acadêmico desenvolvido para a disciplina Desenvolvimento Front-End para Web.
O site apresenta a história, as conquistas, o estádio e os principais ídolos do São Paulo Futebol Clube.
Seu objetivo é proporcionar uma experiência informativa, interativa e responsiva para torcedores e interessados em futebol.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- SVG
- Git e GitHub

## Funcionalidades

- Menu de navegação responsivo.
- Menu dropdown.
- História do São Paulo Futebol Clube.
- Tabela e gráfico SVG de conquistas.
- Imagem do estádio do Morumbi.
- Reprodução do hino em MP3 e OGG.
- Lista interativa de ídolos.
- Busca de jogadores pelo nome.
- Filtro de jogadores por posição.
- Sistema de favoritos.
- Contador atualizado dinamicamente.
- Formulário de contato com validação.
- Atualização automática do ano no rodapé.

## Capturas de tela

### Versão desktop

![Versão desktop](assets/images/desktop.png)

### Versão mobile

![Versão mobile](assets/images/mobile.png)

## Estrutura do projeto

```text
projeto_sp/
├── index.html
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── morumbi.jpg
│   │   ├── desktop.png
│   │   └── mobile.png
│   └── media/
│       ├── tricolor.mp3
│       └── tricolor.ogg
├── .gitignore
└── README.md
```

## Como executar

1. Clone o repositório ou baixe os arquivos.
2. Abra a pasta do projeto.
3. Abra o arquivo index.html no navegador.

Também é possível executar utilizando a extensão Live Server no VS Code.

Não é necessário instalar bibliotecas ou dependências.

## Mapa dos requisitos

| Requisito | Arquivo e localização |
|---|---|
| Organização de pastas | Estrutura do projeto |
| Caminhos relativos | index.html |
| HTML5 e metadados | index.html - head |
| Título principal | index.html - seção início |
| Lista de informações | index.html - seção história |
| Tabela de dados | index.html - seção títulos |
| Links externos | index.html |
| HTML semântico | index.html - header, nav, main, section e footer |
| Imagem com alt | index.html - seção estádio |
| Formulário e labels | index.html - seção contato |
| Fieldset e legend | index.html - formulário |
| Required e pattern | index.html - formulário |
| Multimídia e fallback | index.html - seção galeria |
| Gráfico SVG responsivo | index.html - seção títulos |
| Reset e box-sizing | css/reset.css |
| Variáveis CSS | css/style.css - :root |
| Seletores e combinadores | css/style.css |
| Box model | css/style.css |
| Estados dos links | css/style.css - estados dos links |
| Estilização de lista e tabela | css/style.css |
| Fontes em rem | css/style.css |
| Flexbox | css/style.css - cabeçalho |
| Grid | css/style.css - cards |
| Menu ativo e dropdown | index.html e css/style.css |
| Pseudo-classes estruturais | css/style.css - lista e cards |
| Hover e transform | css/style.css |
| Responsividade | css/style.css - media queries |
| Array de objetos | js/script.js - array idolos |
| If, else if e else | js/script.js - atualizarResumo |
| Switch | js/script.js - classificarJogador |
| For com acumulador | js/script.js - atualizarResumo |
| While | js/script.js - mostrarIdolos |
| Funções e escopo local | js/script.js |
| Const, let, Number e return | js/script.js |
| Map | js/script.js - mostrarIdolos |
| Filter | js/script.js - filtrarIdolos |
| Reduce | js/script.js - atualizarResumo |
| CreateElement e textContent | js/script.js - mostrarIdolos |
| Delegação de eventos | js/script.js - evento da listaIdolos |
| Busca e filtro | js/script.js - filtrarIdolos |
| Favoritos | js/script.js - evento de clique |
| Resumo dinâmico | js/script.js - atualizarResumo |
| Acessibilidade | index.html e js/script.js |
| Script com defer | index.html |

## Testes manuais

- Verificar a navegação entre as seções.
- Testar o menu em dispositivos móveis.
- Testar a reprodução do áudio.
- Testar a busca e o filtro de jogadores.
- Adicionar e remover favoritos.
- Testar a validação do formulário.
- Verificar o Console e a aba Network.
- Verificar a navegação pelo teclado.

## Versionamento

O projeto utiliza Git e GitHub para controle de versões, organização das alterações em branches e integração por Pull Request.

## Observações

Projeto acadêmico independente, sem vínculo oficial com o São Paulo Futebol Clube.

O formulário é demonstrativo e não envia informações para um servidor.

A agenda de jogos não apresenta informações em tempo real.

## Autor

- Nome: João Pedro De Almeida Sobrinho
- RGM: 04813203-9
- Curso: Análise e Desenvolvimento de Sistemas
- Disciplina: Desenvolvimento Front-End para Web
- Professor: Jeofton Costa
- Ano: 2026
