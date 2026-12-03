---
name: MOE Atalaia
description: Centro médico e odontológico de bairro, na Atalaia (Aracaju), com saúde, beleza e bem-estar no mesmo endereço.
colors:
  verde-saude: "#237680"
  azul-beleza: "#0b9bd6"
  indigo-bem-estar: "#2e3192"
  verde-conversa: "#15803d"
  faixa-noturna: "#17394a"
  texto-faixa: "#eaf4f6"
  tinta-profunda: "#1c2b33"
  cinza-mare: "#58707a"
  nevoa-clara: "#f4f8f9"
  branco-consultorio: "#ffffff"
  agua-rasa: "#e8f1f3"
  linha-suave: "#d5e3e7"
  cinza-retrato: "#e6e8ec"
  alerta: "#c2410c"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.4rem + 3.1vw, 3.5rem)"
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2vw, 2.6rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  quote:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 1rem + 1.3vw, 1.8rem)"
    fontWeight: 500
    lineHeight: 1.4
  body-lead:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  name:
    fontFamily: "Bricolage Grotesque, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.2
  ui:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
  small:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "Figtree, Segoe UI, system-ui, -apple-system, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.14em"
rounded:
  input: "10px"
  card: "14px"
  retrato: "16px"
  painel: "22px"
  pilula: "999px"
spacing:
  gutter: "20px"
  grid-gap: "20px"
  card-pad: "26px"
  head-gap: "36px"
  section: "clamp(56px, 8vw, 96px)"
  container: "1160px"
components:
  button-whatsapp:
    backgroundColor: "{colors.verde-conversa}"
    textColor: "{colors.branco-consultorio}"
    rounded: "{rounded.pilula}"
    padding: "14px 22px"
  button-primary:
    backgroundColor: "{colors.verde-saude}"
    textColor: "{colors.branco-consultorio}"
    rounded: "{rounded.pilula}"
    padding: "14px 22px"
  button-ghost:
    backgroundColor: "{colors.branco-consultorio}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.pilula}"
    padding: "14px 22px"
  chip-filter:
    backgroundColor: "{colors.branco-consultorio}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.pilula}"
    padding: "9px 18px"
  chip-filter-selected:
    backgroundColor: "{colors.tinta-profunda}"
    textColor: "{colors.nevoa-clara}"
    rounded: "{rounded.pilula}"
    padding: "9px 18px"
  chip-specialty:
    backgroundColor: "{colors.agua-rasa}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.pilula}"
    padding: "5px 11px"
  card:
    backgroundColor: "{colors.branco-consultorio}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.card}"
    padding: "26px"
  input:
    backgroundColor: "{colors.nevoa-clara}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.input}"
    padding: "12px 14px"
  nav-link:
    textColor: "{colors.cinza-mare}"
    rounded: "{rounded.pilula}"
    padding: "9px 14px"
  nav-link-active:
    backgroundColor: "{colors.agua-rasa}"
    textColor: "{colors.tinta-profunda}"
    rounded: "{rounded.pilula}"
    padding: "9px 14px"
  team-photo:
    backgroundColor: "{colors.cinza-retrato}"
    rounded: "{rounded.retrato}"
  footer-band:
    backgroundColor: "{colors.faixa-noturna}"
    textColor: "{colors.texto-faixa}"
---

# Design System: MOE Atalaia

## Overview

**Creative North Star: "A Clínica do Bairro"**

Uma clínica com estrutura de centro médico e a proximidade de quem mora ao lado. O site é claro e arejado, com fundo cinza-azulado bem leve e superfícies brancas, como a recepção de piso claro do prédio real. A frieza hospitalar fica de fora: as formas são arredondadas, a tipografia tem personalidade e a cor aparece em pontos de sentido, nunca como enfeite.

O sistema nasce do símbolo da marca. Os três traços do logo viram o código das três áreas da clínica: verde para Saúde, azul para Beleza e índigo para Bem-estar. Essa codificação se repete em bordas de cards, marcadores sob as fotos da equipe e títulos de colunas. O verde do WhatsApp é a única cor de ação, porque toda página termina numa conversa com a recepção.

A densidade é média e generosa: seções com bastante respiro vertical, uma ideia por bloco e fotos reais do espaço e da equipe como prova. O sistema rejeita três visuais, confirmados pelo cliente: hospital frio, panfleto popular e template de WordPress.

**Key Characteristics:**
- Fundo cinza-azulado claro com superfícies brancas e bordas finas.
- Três cores de área tiradas do logo, sempre ligadas a Saúde, Beleza ou Bem-estar.
- Verde de WhatsApp reservado para a ação de agendar.
- Display grotesca com personalidade sobre texto humanista e legível.
- Formas macias: botões em pílula, cards e fotos com cantos arredondados.
- Fotos reais (espaço e retratos da equipe no mesmo padrão), sem ilustração genérica.
- Tema claro e escuro, com as mesmas regras nos dois.

## Colors

Uma paleta fria e limpa, de água e céu, aquecida pelas fotos reais e por uma única cor de ação.

### Primary
- **Verde Saúde** (#237680): o acento principal do sistema. Marca a área Saúde, o rótulo de contexto da abertura, o botão primário, o check das listas e a borda do retrato da fundadora. No escuro, clareia para #5cc0ca.

### Secondary
- **Azul Beleza** (#0b9bd6): marca a área Beleza (borda do pilar, marcador da equipe, título da coluna) e o anel de foco do teclado. No escuro: #4cc3f2.

### Tertiary
- **Índigo Bem-estar** (#2e3192): marca a área Bem-estar e fecha o degradê da faixa de chamada (Verde Saúde para Índigo). No escuro: #9fa3ff.

### Functional
- **Verde Conversa** (#15803d): exclusivo dos botões e links de WhatsApp, incluindo o botão flutuante. Texto branco por cima (5:1). No escuro, clareia para #3fc27a e o texto do botão passa a verde-escuro (#06210f), porque branco sobre esse verde não tem contraste.

### Neutral
- **Névoa Clara** (#f4f8f9): fundo da página; também o fundo dos campos de formulário.
- **Branco Consultório** (#ffffff): superfície de cards, cabeçalho, pilares e canais de contato. Também é o fundo fixo do selo do logo, nos dois temas.
- **Água Rasa** (#e8f1f3): superfície secundária para chips de especialidade, link ativo do menu e caixas de confirmação.
- **Linha Suave** (#d5e3e7): bordas de cards, divisores e contorno de botões fantasma.
- **Tinta Profunda** (#1c2b33): texto principal e chip de filtro selecionado.
- **Cinza Maré** (#58707a): texto secundário, parágrafos de apoio e links do menu em repouso.
- **Faixa Noturna** (#17394a) com **Texto da Faixa** (#eaf4f6): rodapé e faixa de história da fundadora. No escuro, #12303d, um pouco mais clara que o fundo para a faixa continuar se destacando. O rótulo sobre a faixa usa sempre o verde-água claro (#5cc0ca), nos dois temas.
- **Cinza Retrato** (#e6e8ec): fundo dos retratos da equipe.
- **Alerta** (#c2410c; no escuro #fb923c): mensagens de erro do formulário e borda do campo inválido. Só para erro.

### Named Rules
**The Três Traços Rule.** Verde, azul e índigo só aparecem como código de área (Saúde, Beleza, Bem-estar) ou como o degradê da marca. Nunca use uma cor de área só para decorar.

**The Uma Conversa Rule.** O Verde Conversa é a cor de agendar. Nenhum outro elemento usa esse verde, e toda ação de WhatsApp usa só ele.

## Typography

**Display Font:** Bricolage Grotesque (com Segoe UI, system-ui, sans-serif)
**Body Font:** Figtree (com Segoe UI, system-ui, -apple-system, sans-serif)

**Character:** Uma grotesca com traço vivo e levemente irregular para títulos, que dá calor sem perder seriedade. Ela é combinada com uma humanista arredondada e muito legível no corpo, próxima do tom acolhedor da marca.

### Hierarchy
Cada papel tem um token no CSS (`--fs-*`); nenhum tamanho de letra fica solto no código.
- **Display** (750, clamp 2.25rem–3.5rem, 1.06, -0.015em): um por página, no título de abertura.
- **Headline** (650, clamp 1.75rem–2.6rem, 1.1, -0.012em): títulos de seção.
- **Title** (650, 1.375rem, 1.2): títulos de cards, colunas e pilares, sempre do mesmo tamanho.
- **Name** (650, 1.125rem, 1.2): nomes da equipe e do selo do herói, em Bricolage.
- **Quote** (500, clamp 1.35rem–1.8rem, 1.4): citações na faixa escura, com até 44 caracteres por linha.
- **Body Lead** (400, 1.1875rem, 1.55): parágrafo de abertura de seção e texto das faixas de chamada, com até 58 caracteres por linha.
- **Body** (400, 1.0625rem, 1.6): texto corrido, com até cerca de 62 caracteres por linha.
- **UI** (700, 1rem): texto de botão.
- **Small** (0.9375rem): menu, filtros, funções da equipe, legendas de sala, rótulos de formulário, o rótulo de contexto do herói.
- **Caption** (0.875rem): etiquetas de especialidade, links "Agendar" dos cards, botões pequenos, legenda da galeria, linha legal.
- **Label** (700, 0.78rem, 0.12em, maiúsculas): só cabeçalhos do rodapé e rótulos dos canais de contato.

### Named Rules
**The Título Equilibrado Rule.** Todo título usa `text-wrap: balance`, com espaçamento entre letras que aperta conforme o tamanho: -0.015em no Display, -0.012em no Headline, -0.01em no Title. Títulos nunca ficam em caixa alta; a caixa alta é só dos rótulos.
**The Rótulo em Frase Rule.** O rótulo de contexto acima do título de abertura (localização na Início, público no Faça parte) é uma frase normal em Small, na cor de destaque, sem caixa alta nem espaçamento largo.

## Layout

Coluna central com largura máxima de 1160px e respiro lateral de 20px, que nunca fica abaixo de 16px e respeita as áreas seguras do celular. As seções têm respiro vertical fluido (56px a 96px). Cada seção abre com título e parágrafo de apoio (até 720px de largura), seguidos de 36px até o conteúdo. Sem rótulo pequeno acima do título de seção. Toda aba termina na faixa de chamada para o WhatsApp.

- **Abertura:** duas colunas (texto 1.05fr e foto 0.95fr), com espaço entre elas de 28px a 64px. Abaixo de 860px, vira uma coluna.
- **Grades de três:** pilares, missão/visão/valores e modalidades usam três colunas iguais com 20px de espaço. Abaixo de 860px, viram uma coluna.
- **Equipe:** grade automática com colunas de no mínimo 180px e espaço de 32px por 20px. Abaixo de 520px, fica fixa em duas colunas.
- **Galeria:** mosaico de 4 colunas com linhas de 210px, combinando blocos largos e altos. Abaixo de 860px, vira 2 colunas com linhas de 160px.
- **Divisão em duas:** texto e foto, ou duas listas, em 1fr 1fr. Abaixo de 860px, vira uma coluna.
- **Menu:** recolhe para um botão "Menu" abaixo de 960px.

As páginas são abas dentro de um único documento, trocadas pelo endereço `#` e sempre abrindo do topo.

## Elevation & Depth

Hoje o sistema é quase todo plano: a profundidade vem do contraste em camadas (cards brancos sobre a Névoa Clara, chips em Água Rasa) e de bordas finas em Linha Suave. As sombras aparecem só em elementos que flutuam sobre outra coisa: o selo sobre a foto da fachada e o botão flutuante do WhatsApp.

Por decisão do cliente, o sistema adota **camadas suaves**: cards podem ganhar uma sombra leve e difusa quando uma tela nova pedir mais relevo. A sombra sempre complementa a borda e o contraste de superfície, nunca os substitui.

### Shadow Vocabulary
- **Selo flutuante** (`box-shadow: 0 12px 30px -16px rgba(10,40,50,.35)`): selo sobre fotos, como o "Seja bem-vindo" na fachada.
- **Botão flutuante** (`box-shadow: 0 10px 24px -8px rgba(0,0,0,.45)`): o botão fixo de WhatsApp no canto da tela.
- **Card suave, permitido** (`box-shadow: 0 8px 24px -18px rgba(10,40,50,.30)`): relevo opcional para cards em telas novas. Ainda não é usado no site atual.

### Named Rules
**The Camadas Suaves Rule.** Sombras são longas, difusas e de baixa opacidade, puxadas para o tom azul-petróleo. Sombra curta, dura ou preta pura em cards está fora do sistema.

## Shapes

Formas macias em quatro degraus: campos de formulário e o selo do logo com 10px, cards e fotos da galeria com 14px, retratos da equipe com 16px, e painéis grandes (foto de abertura e faixa de chamada) com 22px. Botões, chips, links do menu e marcadores de área são pílulas (999px). O único círculo é o retrato da fundadora na faixa escura, com borda de 4px em Verde Saúde.

Retratos da equipe são sempre retângulos na proporção 4:5 sobre Cinza Retrato. Fotos de salas seguem a proporção 3:2 com cantos de 10px.

## Components

**Macios e diretos:** botões em pílula, cantos arredondados e uma ação clara por bloco.

### Buttons
- **Shape:** pílula (999px), texto em 700 com 1rem e ícone de 20px à esquerda quando houver.
- **WhatsApp (ação principal):** fundo Verde Conversa, texto branco no claro e verde-escuro (#06210f) no escuro, 14px por 22px. É o botão de agendar em todas as páginas.
- **Primary:** fundo Verde Saúde, texto branco. Para ações que não levam ao WhatsApp, como "Preparar mensagem".
- **Ghost:** fundo branco, borda de 2px em Linha Suave, texto em Tinta Profunda. Para caminhos secundários, como "Conhecer os especialistas".
- **Sobre a faixa em degradê:** o botão de WhatsApp inverte para fundo branco com texto verde-escuro (#14532d).
- **Hover / Focus:** sobe 1px em 0.15s. O foco mostra um anel de 3px em Azul Beleza com 3px de afastamento.
- **Compacto:** no cabeçalho, 10px por 18px com 0.92rem.

### Chips
- **Especialidade:** pílula em Água Rasa, 0.88rem, 5px por 11px. Lista as especialidades dentro dos pilares.
- **Filtro:** pílula branca com borda de 1.5px em Linha Suave, peso 600. Quando selecionado, inverte para fundo Tinta Profunda com texto claro.
- **Marcador de área:** traço de 16px por 4px na cor da área, abaixo de cada retrato. Uma pessoa pode ter dois.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** Branco Consultório.
- **Shadow Strategy:** plano por padrão; pode usar o Card suave (veja Elevation & Depth).
- **Border:** 1px em Linha Suave.
- **Internal Padding:** 26px (de 28px a 30px em listas maiores).
- **Pilar de área:** card com borda fina em Linha Suave, um traço de 32px por 5px na cor da área acima do título (o mesmo traço do logo e dos marcadores da equipe) e o título na mesma cor. Nada de faixa grossa colada na borda arredondada.

### Inputs / Fields
- **Style:** borda de 1.5px em Linha Suave, fundo Névoa Clara, cantos de 10px, 12px por 14px. Rótulo em 600 acima do campo.
- **Focus:** anel de 3px em Azul Beleza.
- **Confirmação:** caixa em Água Rasa com cantos de 10px, que aparece depois do envio com o botão de WhatsApp.

### Navigation
- **Cabeçalho:** fixo no topo, fundo branco, borda inferior em Linha Suave e 74px de altura. O logo fica dentro de um selo branco com cantos de 10px.
- **Links:** pílulas de 9px por 14px em 600 e 0.96rem, em Cinza Maré. No hover e na página ativa, o fundo fica em Água Rasa e o texto em Tinta Profunda.
- **Celular:** abaixo de 960px, botão "Menu" com borda que abre uma lista vertical sob o cabeçalho. O botão de agendar do cabeçalho some e o botão flutuante assume.

### Retrato da Equipe (signature)
Foto 4:5 com cantos de 16px sobre Cinza Retrato, marcador de área abaixo, nome em display (1.08rem, 650), especialidade em Cinza Maré e link "Agendar" em Verde Conversa (nome acessível "Agendar com [nome] pelo WhatsApp"). Só entra na grade quem tem foto no padrão; quem ainda não tem aparece na Lista Compacta. Quem não atende o paciente diretamente (ex.: anestesista) não ganha link de agendar.

### Faixa de Chamada (signature)
Painel com cantos de 22px, degradê fixo de 120° de Verde Saúde (#237680) para Índigo Bem-estar (#2e3192), igual nos dois temas, título branco de até 20 caracteres por linha e um único botão de WhatsApp invertido, sempre com o texto "Agendar pelo WhatsApp" (ou "Agendar visita" no Faça parte). Fecha todas as abas, menos Contato, que já é o próprio caminho de conversa.

### Canal de Contato
Linha branca com borda e cantos de 14px. Traz o rótulo em maiúsculas, o valor em 1.2rem/700 com números tabulares e selecionável, e ações compactas à direita (ligar, copiar, abrir conversa ou ver no mapa), cada uma com no mínimo 44px de altura no toque. No celular, empilha.

### Filtro de Especialidades (signature)
Três níveis, sempre nesta ordem: tipo de atendimento (filtros em pílula: Todos, Médicos, Dentistas, Terapias, Estética) → especialidades daquele tipo (pílulas em Água Rasa; a escolhida fica em Verde Saúde com texto branco) → quem atende. Uma linha de situação anuncia o resultado ("Ortodontia (aparelho): 1 profissional · Ver todos") para leitores de tela. Especialidade sem profissional listado mostra um card de estado vazio com explicação e o botão de WhatsApp já com a especialidade na mensagem. Os pilares da Início mostram até 6 especialidades por área (primeiro as que têm profissional) como atalhos para esse filtro, mais um "+N especialidades".

### Lista Compacta
Linhas de 52px com borda inferior em Linha Suave: nome em 650, função em Cinza Maré, link "Agendar" à direita. Usada para profissionais ainda sem retrato no padrão, sempre abaixo da grade e obedecendo ao mesmo filtro.

### Mensagens do Formulário
Erro em Alerta, logo acima do botão, dizendo o que falta preencher; o campo vazio ganha borda em Alerta. O sucesso aparece numa caixa em Água Rasa com o botão de WhatsApp.

## Do's and Don'ts

### Do:
- **Do** usar Verde Saúde, Azul Beleza e Índigo Bem-estar só para identificar as áreas ou no degradê da faixa de chamada.
- **Do** usar o Verde Conversa (#15803d) em todo botão de agendar, e em nada além disso.
- **Do** manter os retratos da equipe em 4:5 sobre Cinza Retrato (#e6e8ec), com cantos de 16px.
- **Do** abrir cada seção com título e parágrafo de apoio, e deixar 36px até o conteúdo.
- **Do** terminar toda aba com a faixa de chamada para o WhatsApp.
- **Do** usar a lista única de especialidades (no script da página) para pilares e filtro, nunca listas digitadas à mão em dois lugares.
- **Do** dar a todo elemento novo valores nos dois temas, claro e escuro, pelos mesmos tokens.
- **Do** usar fotos reais do espaço e da equipe.

### Don't:
- **Don't** deixar o site com cara de hospital frio: branco clínico puro como fundo de página, azul-hospital e aparência de laboratório.
- **Don't** deixar o site com cara de panfleto popular: cores gritantes, selos de preço e promoção, muitos destaques competindo.
- **Don't** repetir o visual de template de WordPress do site atual: blocos repetidos em todas as páginas e fotos em círculo com o logo dentro.
- **Don't** misturar retratos antigos (círculo com logo) com o padrão novo da equipe.
- **Don't** usar sombra dura ou preta em cards; siga a Camadas Suaves Rule.
- **Don't** colocar faixa grossa de cor em um só lado de um card arredondado; a cor da área entra como traço acima do título.
- **Don't** pôr texto em cor que fique abaixo de 4,5:1 sobre o fundo (3:1 para títulos grandes), nos dois temas.
- **Don't** usar caixa alta em títulos; ela é só dos rótulos.
- **Don't** pôr rótulo pequeno em maiúsculas acima de título de seção; o título fala sozinho.
