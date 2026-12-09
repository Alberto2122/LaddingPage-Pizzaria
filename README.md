# Borda De Ouro — Pizzaria (Landing Page)

Site multipage de uma pizzaria fictícia, criado como **TCC do curso de Análise e Desenvolvimento de Sistemas**. O foco é praticar HTML, CSS e JavaScript: navegação multipage, cardápio com carrinho funcional e telas de login/cadastro.

> **Projeto fictício:** a marca "Borda De Ouro", o cardápio, os preços e os contatos são fictícios e existem apenas para fins de estudo. Não corresponde a um estabelecimento real.

## O que o site tem

- **Home** (`index.html`) — apresentação, sobre nós, destaques do cardápio e contatos.
- **Cardápio** (`Carrinho.html`) — pizzas e esfihas com fotos, preços em R$ e carrinho em JavaScript: adicionar, mudar quantidade, remover e finalizar (demonstração, sem envio real).
- **Login / Cadastro** (`LoginCadastro.html`) — telas animadas de login e cadastro (demonstração, sem envio de dados).
- **Design** — tema escuro com amarelo `#ffc506`, fonte Noto Sans, layout responsivo (mobile e desktop).

## Tecnologias

- HTML5 e CSS3 (sem frameworks)
- JavaScript puro (carrinho, menu mobile, formulários)
- Font Awesome (ícones) e Google Fonts (Noto Sans)

## Estrutura

```text
.
├── index.html                 # Home
├── Carrinho.html              # Cardápio + carrinho
├── LoginCadastro.html         # Login / cadastro
├── README.md
└── assets/
    ├── CSS/
    │   ├── style.css          # Estilos da home
    │   ├── Carrinho.css       # Estilos do cardápio/carrinho
    │   └── LoginCadastro.css  # Estilos do login/cadastro
    ├── JS/
    │   ├── script.js          # Menu mobile
    │   ├── Carrinho.js        # Lógica do carrinho
    │   └── LoginCadastro.js   # Troca de painéis e formulários
    └── imagens/
        ├── Index.Img/         # Imagens da home (fundo, cozinha, logo)
        ├── Pizzas/            # Fotos das pizzas
        └── Esfihas/           # Fotos das esfihas
```

## Como rodar

Como o site usa apenas arquivos estáticos, basta servir a pasta com um servidor local (os caminhos são relativos, então funciona em qualquer hospedagem estática, como Vercel ou GitHub Pages):

```bash
# na raiz do projeto
python3 -m http.server 8000
```

Depois abra <http://localhost:8000> no navegador.

## Autor

Alberto Silva Magalhães — projeto de TCC, 2023.
