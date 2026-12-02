# Yung Lixo Store (Mirror Fashion) — site estático

Site da atividade de publicação no GitHub Pages. É um site **estático** (HTML, CSS e JavaScript), então funciona direto no GitHub Pages sem servidor.

## Estrutura

```
index.html        página inicial ("Sobre")
loja.html         listagem de produtos
produto.html      página do produto (camisa Validation)
checkout.html     finalização de compra (demonstração)
reset.html        página em construção
css/              estilos (bootstrap, estilos, sobre, produto, checkout, reset)
js/               scripts (jquery, bootstrap, banner, produto, checkout)
img/              imagens (produtos em img/produtos/)
fonts/            fontes do bootstrap (glyphicons)
open-iconic/      biblioteca de ícones usada no checkout
.nojekyll         desativa o processamento Jekyll do GitHub Pages
```

## Como publicar

1. Crie um repositório público no GitHub.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Aguarde alguns minutos e acesse `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Observações

- Não há backend: o checkout é apenas uma demonstração e não envia nem salva dados.
- Não coloque senhas, tokens, chaves de API ou dados pessoais reais neste repositório. Ele é público.
