# Briefing e valores

Página única (HTML, CSS e JS puro, sem build) com a tabela de valores de referência e o briefing de identidade visual. O cliente escolhe pacote e adicionais, vê uma estimativa e envia o resumo pelo WhatsApp.

## Estrutura

```
index.html      página
css/style.css   visual (vinho #81021F, titânio #1E1A2D e dourado #E3BD8D)
js/config.js    nome da marca e número de WhatsApp
js/data.js      preços, pacotes, regras e itens do briefing
js/main.js      renderização, estimativa, validação e envio
```

## Configurar

1. Em `js/config.js`, troque `brand` e preencha `whatsapp` só com números, com país e DDD (ex.: `5584999999999`). Vazio, o WhatsApp abre e o cliente escolhe o contato.
2. Em `js/data.js`, ajuste preços e textos (a tabela é o "Rascunho V2").
3. Remova `<meta name="robots" content="noindex">` do `index.html` quando for divulgar.

## Rodar localmente

```
python3 -m http.server 8000
```

## Como funciona a estimativa

Soma o pacote escolhido com 1 unidade de cada adicional marcado. Itens "a partir de" mostram o aviso. As quantidades reais vão no campo de detalhes e o orçamento final é fechado depois do briefing.

## Salvar em .md

O botão "Salvar em .md" baixa o briefing preenchido como `briefing-<marca>.md`, com seções e a estimativa. Funciona no navegador, sem servidor.

## Privacidade

Nada é salvo ou enviado para servidor. O resumo só sai quando o cliente toca em "Enviar pelo WhatsApp".

## Publicar

Site estático: Vercel, Cloudflare Pages ou GitHub Pages, sem configuração de build.
