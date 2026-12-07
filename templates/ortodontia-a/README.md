# Modelo "Azul Confiança" · site de ortodontia

Site de uma página para clínica de ortodontia ou ortodontista. Feito a partir do odonto-c: a área (nomes, ícone, JSON-LD) fica em `config.area`. HTML, CSS e JavaScript puros, sem build.
Tudo o que muda de um cliente para outro fica no `config.js`.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `index.html` | Estrutura das seções (não precisa mexer) |
| `config.js` | **Os dados do cliente**: nome, contatos, horários, cor, textos, tratamentos, FAQ |
| `style.css` | Visual. Os valores estão explicados no `DESIGN.md` |
| `script.js` | Monta o site a partir do config e cuida das animações |
| `DESIGN.md` | Cores, tipografia, espaços, componentes e animações |
| `assets/` | Fotos e ícone |

## Personalizar em 6 passos
1. **Tipo.** `tipo: 'clinica'` deixa o nome da clínica em destaque e os textos no plural.
   `tipo: 'profissional'` destaca o dentista, com especialidade e CRO, e escreve no singular.
   Todo texto com `{ clinica: '...', profissional: '...' }` troca sozinho, inclusive o JSON-LD
   (`Dentist` + `MedicalClinic` ou só `Dentist`).
2. **Dados.** Troque tudo o que está entre colchetes, como `[NOME DA CLÍNICA]` e `CRO-[UF] [NÚMERO]`.
   O WhatsApp vai só com números, com 55 e DDD: `5511999999999`.
3. **Horários.** Uma lista de faixas por dia: `seg: [['08:00', '12:00'], ['14:00', '18:00']]`.
   Dia vazio é fechado. O selo "Aberto agora / Fechado agora" usa o horário de Brasília.
4. **Cor.** Mude só `cores.primaria`. O marinho, o azul claro e os fundos saem dela, e o botão
   continua com contraste suficiente para texto branco.
5. **Fotos.** Coloque em `assets/` com os nomes do config (`hero.jpg`, `sobre.jpg`,
   `espaco-1.jpg` a `espaco-5.jpg`, `compartilhar.jpg` de 1200 × 630). Foto que não existe vira
   um quadro "[FOTO]". Sem fotos do espaço, use `secoes.espaco: false`.
6. **Seções.** Ligue ou desligue em `secoes`. O menu acompanha.

## Regras do CFO (não apague)
- Nada de preço, promessa de resultado, "antes e depois" ou superlativo ("o melhor", "o único").
- Os depoimentos que vêm no `config.js` são **exemplos fictícios**, só para a prévia. Antes de publicar, troque por depoimentos reais com autorização **por escrito** de cada paciente. Sem isso: `secoes.depoimentos: false`.
- Nome e CRO do responsável técnico aparecem no rodapé.
- Tudo marcado `[CONFIRMAR COM O CLIENTE]` precisa ser conferido antes de publicar.

## Animações
GSAP, ScrollTrigger e Lenis vêm por CDN. Quem pede movimento reduzido no sistema vê o site parado.
A lista completa, com durações e easings, está no `DESIGN.md`.

## Publicar
Suba a pasta inteira para qualquer hospedagem estática (GitHub Pages, Netlify, Hostinger).
Preencha `url` no config com o endereço final, para o Open Graph e o JSON-LD.

## Usado pela Biblioteca do app Negócios
O app abre este modelo com três variáveis opcionais, sem mexer nos arquivos:
`window.SITE_DADOS` (dados do cliente por cima do config), `window.SITE_MODO`
(`site`, `editor` ou `print`) e `window.SITE_BASE` (endereço da pasta, para achar `assets/`).
