# DESIGN.md · Modelo "Azul Confiança" (odontologia)

Fonte única de verdade do visual. As variáveis abaixo estão em `style.css` (`:root`) e são
recalculadas pelo `script.js` a partir de `cores.primaria` do `config.js`: trocar essa cor troca o
site inteiro.

## Referência
Print do Pinterest de uma landing de clínica odontológica: topo azul-marinho com foto grande e
cartão translúcido à direita; faixa marinho com cartões de tratamento (o do meio realçado em azul
claro); seção branca "por que nós" com três itens de ícone e uma foto grande com selo flutuante;
cartões de serviço claros com seta; faixa marinho arredondada no fim.

Mudanças em relação à referência, por regra (CFO e sem fatos inventados):
- Os números do cartão do topo (anos, pacientes, satisfação) viraram o selo **Aberto agora /
  Fechado agora**, o horário de hoje, o local e o CRO.
- Os avatares de "pacientes felizes" viraram o nome e o CRO do responsável.
- O selo "Pain-Free 4.9/5" sobre a foto virou o cartão com nome, especialidade e CRO.
- "Watch video" saiu: o topo tem uma só ação principal.
- O topo sempre tem foto: sem foto do cliente, usa `assets/hero.jpg` (Unsplash, licença livre),
  uma dentista atendendo no consultório (refletor e espelho), para entender o serviço na hora.
- Os rótulos pequenos acima dos títulos ("Our Expertise") saíram: o título fala sozinho.

## Cores
Valores padrão (primária `#1f5aa6`). Todos derivam da primária em HSL, mantendo o matiz.

| Variável | Hex | Papel | Contraste |
|---|---|---|---|
| `--marinho-950` | `#0a1b33` | faixas escuras, rodapé | branco 17.2:1 |
| `--marinho-900` | `#0e2547` | base do topo, cabeçalho rolado | branco 15.3:1 |
| `--marinho-800` | `#143461` | cartões sobre o escuro | branco 12.4:1 |
| `--azul` | `#1f5aa6` | botão principal (texto branco), links | branco 6.8:1 |
| `--azul-claro` | `#8fb7ea` | palavra de destaque no escuro, realces | sobre marinho-950 8.3:1 |
| `--azul-suave` | `#dce8f8` | círculos de ícone, cartão realçado | — |
| `--gelo` | `#f4f7fc` | fundo das seções claras | — |
| `--gelo-2` | `#eaf0f9` | cartões claros | — |
| `--linha` | `#d7e2f1` | bordas e divisórias | — |
| `--texto` | `#0e1d33` | texto no claro | sobre gelo 15.7:1 |
| `--texto-2` | `#4a5b74` | texto secundário no claro | sobre gelo 6.4:1 |
| `--claro-2` | `#c6d6ee` | texto secundário no escuro | sobre marinho-950 11.7:1 |
| `--zap` | `#1fae5b` | só o botão fixo do WhatsApp | branco 2.9:1 (só o ícone, 30 px; cor oficial do WhatsApp) |

A palavra de destaque do título usa `--azul-claro` no escuro e `--azul` no claro.

## Tipografia
Albert Sans (Google Fonts, variável 400–700, `display=swap`). Geométrica e firme como a da
referência, sem ser uma das fontes que todo site gerado usa.

| Papel | Tamanho | Peso | Entrelinha | Espaçamento |
|---|---|---|---|---|
| Título do topo | `clamp(2.6rem, 5.4vw, 4.6rem)` | 700 | 1.02 | -0.035em |
| Título de seção | `clamp(2rem, 3.6vw, 2.9rem)` | 700 | 1.08 | -0.03em |
| Título de cartão | `1.08rem` | 650 | 1.3 | -0.01em |
| Corpo | `1.0625rem` | 400 | 1.6 | 0 |
| Pequeno | `0.875rem` | 500 | 1.45 | 0 |

Medida do texto: até 60 caracteres por linha nos parágrafos.

## Espaço e forma
- Contêiner: 1200 px, margem lateral 24 px (20 px no celular).
- Seções: `clamp(72px, 9vw, 128px)` em cima e embaixo.
- Raios: cartões 22 px, fotos grandes 28 px, faixa de contato 32 px, botões e selos em pílula.
- Sombras: cartões `0 18px 40px -22px rgba(10,27,51,.35)`; selos flutuantes
  `0 24px 48px -20px rgba(10,27,51,.45)`.
- Alvos de toque: no mínimo 44 × 44 px.

## Componentes
- **Botão principal:** pílula `--azul`, texto branco 600, círculo branco com seta à direita.
  O mesmo em todas as seções.
- **Botão contorno:** pílula com borda de 1.5 px (branca no escuro), seta em círculo.
- **Cartão de tratamento:** no escuro, fundo `rgba(255,255,255,.06)` e borda
  `rgba(255,255,255,.12)`; no foco ou ao passar o mouse, vira azul suave com texto escuro (o
  realce do cartão do meio da referência).
- **Cartão translúcido do topo:** `rgba(14,37,71,.62)` com desfoque de 18 px.
- **Acordeão:** cartões claros, botão com `aria-expanded`, ícone de mais que gira.
- **Formulário:** 4 campos; a validação só aparece depois que a pessoa sai do campo ou envia.

## Movimento
GSAP 3.12 + ScrollTrigger + Lenis 1.1 (CDN). Só no modo `site`: na prévia do editor e no print tudo
fica parado e visível. Com `prefers-reduced-motion` nada se mexe, o Lenis não liga e o conteúdo
aparece direto. Versões desktop (a partir de 981 px) e celular separadas com `gsap.matchMedia()`,
que desfaz e refaz os gatilhos ao redimensionar.

Regras: anima só `transform` e `opacity`. Exceções pequenas: o raio da foto do topo enquanto ela
encolhe (0 → 28 px) e o `stroke-dashoffset` do ícone de confirmação (24 px). Nenhum estado inicial esconde CTA: abertura, cabeçalho e botões entram com
`opacity`, nunca com `visibility`, e a abertura não recebe clique. Elementos com `transition` no CSS
ganham `.sem-trans` durante a entrada e o GSAP limpa o `transform` no fim.

| Token | Valor |
|---|---|
| Easing padrão | `expo.out` (= `cubic-bezier(.16, 1, .3, 1)` no CSS) |
| Cortina e máscara da foto | `expo.inOut` |
| Parallax e scrub | `none` (linear, preso à rolagem) |
| Lenis | duração 1.1, easing exponencial; `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker` chama `lenis.raf`, `lagSmoothing(0)` |
| Âncoras | `lenis.scrollTo`, 1.4 s, 80 px abaixo do cabeçalho |

### Global
- **Abertura** (só na primeira visita da sessão): fundo marinho-950 com o dente e o nome; ícone
  0.5 s, nome sobe da máscara 0.6 s, cortina sobe 0.6 s a partir de 0.6 s. Total 1.2 s.
- **Barra de progresso**: 3 px no topo, `--azul-claro`, `scaleX` preso à rolagem (scrub 0.3).
- **Cursor** (só mouse): anel transparente de 18 px, borda branca de 1.5 px com `mix-blend-mode: difference`;
  abre para 56 px sobre links, botões, cartões e fotos (0.45 s). Nunca bolinha cheia. O cursor do sistema continua.
- **Botões**: preenchimento que desliza da esquerda (0.55 s, `--azul-forte` no principal, branco
  12% no contorno) e seta que anda 4 px. Magnético nos botões principais e no WhatsApp (só mouse):
  até 10 px, `quickTo` 0.6 s.
- **Botão fixo "Agendar avaliação"**: aparece depois do topo (sobe 140% → 0, 0.6 s) e some ao
  chegar no contato. Celular: da margem até o WhatsApp. Funciona mesmo sem GSAP.

### Por seção
| Seção | Desktop | Celular |
|---|---|---|
| Topo | Título linha a linha (máscara, `yPercent` 112 → 0, 1.1 s, intervalo 0.1); texto e botões sobem 24 px (0.9 s, intervalo 0.08); cartão translúcido vem 32 px da direita; foto com zoom lento 1.2 → 1.08 (2.6 s). Ao rolar, o topo fica fixo: a foto (com o degradê dentro dela) encolhe pouco para um cartão (escala 0.93, raio 24 px), sem parallax extra para não sair do quadro, e o texto sobe 32 px e some, enquanto a seção Sobre sobe por cima com cantos de 32 px | Mesma entrada, sem fixar e sem parallax |
| Sobre | Texto acende palavra por palavra (opacidade 0.2 → 1, scrub); foto revelada por um véu que recolhe (1.2 s, `expo.inOut`), zoom 1.34 → 1.16 e parallax ±6%; cartão do responsável entra depois (0.6 s) | Mesmo, sem parallax |
| Tratamentos | Cartões entram com escala 0.94 e 48 px (0.9 s, intervalo 0.08). Direto, sem fixar a seção: o primeiro cartão já vem destacado e os outros acendem no hover e no foco | Lista normal com a mesma entrada |
| O espaço | Fotos ampliam de 0.9 ao entrar (1.1 s); parallax com velocidades diferentes (5% a 13%) | Só a ampliação |
| Depoimentos | Cartões com 5 estrelas (`#b26a00`, 3.9:1 no `--gelo`), texto, nome e tratamento. Faixa contínua (38 px/s) que desacelera e pausa no hover e no foco; botão Pausar/Continuar (WCAG 2.2.2) | Carrossel de arrastar (scroll-snap) |
| Perguntas | Acordeão: altura com `grid-template-rows` 0.5 s, ícone de mais gira 45° | Igual |
| Contato | Faixa sobe 40 px; rótulos flutuantes nos campos (0.35 s); botão de envio magnético; confirmação: o botão vira "Mensagem pronta no WhatsApp" com um visto desenhado (0.45 s) por 5 s | Igual, sem magnético |

Títulos e textos das outras seções sobem 28 px e aparecem (0.8 s, intervalo 0.07) quando a seção
chega a 78% da tela, uma vez só.
