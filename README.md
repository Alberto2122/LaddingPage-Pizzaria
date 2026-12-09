# Borda De Ouro — Pizzaria

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Ao vivo](https://img.shields.io/badge/Ao%20vivo-Ver%20o%20site-16a34a?style=for-the-badge)](https://laddingpage-pizzaria.vercel.app/)

Site de uma página só da pizzaria fictícia **Borda De Ouro**, projeto de TCC feito para treinar e testar conhecimento. Não corresponde a um estabelecimento real: marca, cardápio, preços e contatos são fictícios.

🌐 **Ver o site ao vivo:** https://laddingpage-pizzaria.vercel.app/

## O que o site tem

- **Cardápio** — 6 pizzas (Calabresa, Marguerita, Portuguesa, Frango com Catupiry, Quatro Queijos e Chocolate com Morango), todas grandes, 35 cm e 8 fatias, com filtros por categoria (Todas, Salgadas, Vegetarianas e Doces).
- **Monte a sua pizza** — montador interativo: tamanho (Pequena, Média ou Grande), borda recheada (tradicional, Catupiry, Cheddar ou Chocolate) e ingredientes, com prévia ao vivo e preço atualizado na hora.
- **Pedido** — gaveta lateral com quantidades, total, botão de copiar o pedido e finalização com código de confirmação (`BO-XXXX`).
- **Reserva de mesa** — formulário com nome, data, horário e número de pessoas, com confirmação e código de reserva (`RES-XXXX`).
- **A casa** — a história e o ritual da pizzaria: massa de 48 horas, ingredientes do dia e forno a lenha a 450 °C.

Tudo funciona só no navegador, sem servidor e sem envio de dados: pedido e reserva vivem apenas na sessão da página.

## Tecnologias

- HTML, CSS e JavaScript puros — sem build e sem dependências de servidor
- Tipografia DM Serif Display e DM Sans (Google Fonts, precisa de internet para carregar; sem ela, o navegador usa as fontes de reserva Georgia/system-ui)
- Suporte a modo claro e escuro (`prefers-color-scheme`) e layout responsivo

## Como rodar

Abra o arquivo `index.html` direto no navegador, ou sirva a pasta com um servidor estático:

```bash
python3 -m http.server
```

Depois abra http://localhost:8000 no navegador.

## Estrutura

```text
index.html          # o site inteiro: HTML, CSS e JavaScript em um só arquivo, imagens embutidas
Carrinho.html       # redireciona para index.html (o carrinho vive na gaveta "Seu pedido")
LoginCadastro.html  # redireciona para index.html (não há login: tudo é local, sem conta)
README.md
```

## Autor

**Alberto Silva Magalhães** — Desenvolvedor Front-end

- Portfólio: https://portfolio-nine-pi-waynj794ce.vercel.app/
- GitHub: https://github.com/Alberto2122
- LinkedIn: https://www.linkedin.com/in/alberto-magalhães-699870262
