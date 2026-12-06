# Prévias de site

Página pública das prévias geradas na aba **Biblioteca** do app Negócios.

- `index.html?p=<código>`: mostra a prévia de um lead (lê do Supabase pela função `previa_por_slug`).
- `index.html?demo=<modelo>`: mostra o modelo com os dados de exemplo.
- `motor.js`: junta o modelo com os dados. Usado aqui e no Negócios (prévia ao vivo).
- `catalogo.json`: nichos e modelos, com os dados de exemplo de cada um.
- `templates/<modelo>/index.html`: o modelo. Campos `{{nome}}`, listas `{{#servicos}}…{{/servicos}}`.
- `fotos/<nicho>/`: banco de fotos sem direitos autorais de cada nicho. Liste as fotos no campo `fotos` do modelo em `catalogo.json`.

## Novo modelo

1. Copie `templates/odonto-a/` para `templates/<novo>/` e mude o HTML/CSS.
2. Adicione o modelo em `catalogo.json` (id, nicho, nome, descrição, fotos, dados de exemplo).
3. Gere a miniatura: abra `?demo=<novo>` em 1280×880 e salve como `templates/<novo>/thumb.png`.

## Publicar

Repositório público no GitHub Pages. Depois de publicar, coloque o endereço em
`config.js` do Negócios, campo `previas`.
