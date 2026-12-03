# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **Pacientes (público principal):** moradores da Atalaia e da Zona Sul de Aracaju, incluindo famílias com crianças e idosos. A situação típica: precisa de um médico, dentista, psicólogo, fisioterapeuta ou tratamento estético e quer resolver isso perto de casa. O trabalho dessas pessoas no site é descobrir quem atende ali, confiar no lugar e marcar a consulta.
2. **Profissionais de saúde (público secundário):** quem procura consultório para alugar (sala exclusiva, turno fixo ou por hora) sem arcar com recepção, contas e IPTU. O trabalho dessas pessoas no site é avaliar a estrutura e pedir uma visita ou proposta.

## Product Purpose

A MOE Atalaia (marca completa: "MOE Atalaia, Centro Médico Odontológico Especializado") é um centro multiespecialidades de saúde, beleza e bem-estar na Atalaia, em Aracaju/SE. Ela existe para que o morador da região se cuide sem atravessar a cidade. O site é a porta de entrada: o sucesso é o paciente chamar a recepção no WhatsApp para agendar, e o profissional chamar para conhecer as salas.

Esta pasta guarda a proposta de reconstrução do site atual, moeatalaia.com, que é WordPress.

## Positioning

Confirmado pelo cliente: o diferencial é **localização + qualidade**.
- **Localização:** fica dentro da Atalaia, perto de quem mora na Zona Sul, longe do trânsito do centro, com estacionamento.
- **Qualidade dos profissionais:** bons profissionais, incluindo os de maior tempo de carreira.
- **Qualidade da estrutura:** prédio próprio, salas climatizadas, acessibilidade, recepção, jardim interno e espaço infantil.

Em aberto: a frase final de posicionamento ainda será definida em conjunto com o cliente. Por enquanto, não usar como argumento central "preço acessível" nem "clima de família", que não foram confirmados.

## Operating Context

- Todo agendamento acontece pelo WhatsApp da recepção. Não existe sistema de agendamento on-line integrado ao site.
- Os pacientes chegam pelo celular: Instagram, Google (busca e avaliações) e indicação.
- Horário: segunda a sexta, 08h às 20h · sábado, 08h às 12h.
- Endereço: R. João Carvalho de Aragão, 391 - Atalaia, Aracaju - SE, 49037-620.
- Contatos: WhatsApp e telefone (79) 99853-5757 · fixo (79) 3085-8876 · moeatalaia@gmail.com.
- Redes: instagram.com/moeatalaia · facebook.com/moeatalaia · canal no YouTube · ficha no Google.

## Capabilities and Constraints

- Áreas: Saúde, Beleza e Bem-estar, com mais de 20 especialidades (lista em `index.html`).
- Equipe atual: 19 nomes. Dra. Rúbia Lima, Dr. Arthur, Cássia Muniz, Cristina e Ana Paula estão sem foto no padrão novo; falta confirmar se ainda atendem.
- Aluguel de salas em três modalidades: sala exclusiva, turno fixo e por hora.
- Formulários não enviam para servidor: montam uma mensagem e abrem o WhatsApp da recepção.
- Implementação atual: um único `index.html` estático, com as 5 páginas como abas por `#hash` (Início, Nossos especialistas, Sobre nós, Contato, Faça parte) e imagens em `img/`.
- Em aberto: hospedagem e domínio (o cliente pediu para decidir depois).
- Em aberto: se os posts do blog e o vídeo institucional do site atual voltam.

## Brand Commitments

- Nome: MOE Atalaia. Logo em `img/logo.png`, com o símbolo de três traços (verde-água, azul-céu e índigo) e a palavra "moe".
- Voz: português do Brasil, falando com "você"; acolhedora, direta e sem jargão médico sem explicação.
- Valores declarados pela clínica: amor ao próximo, respeito ao cliente, prazer em servir, honestidade, dedicação e cuidado em cada fase da vida.
- Sócia-fundadora: Erika Cavalcante, dentista, moradora da Atalaia há 25 anos. As citações atribuídas a ela no site foram reescritas e precisam da aprovação dela.

## Evidence on Hand

- **Avaliações no Google:** existem (confirmado). A nota e os comentários ainda não foram coletados; buscar na ficha antes de citar.
- **Fotos da equipe:** 14 retratos no padrão novo (4:5, fundo cinza-claro) em `img/equipe/`, recortados da imagem enviada pelo cliente.
- **Fotos do espaço:** fachada (`img/espaco1.jpg`), recepção, jardim interno, sala infantil e 16 fotos de salas (`img/sala-*.jpg`).
- **Não existem ou não foram confirmados, portanto não inventar:** depoimentos de pacientes, lista de convênios, ano de fundação, número de pacientes atendidos, prêmios ou certificações.

## Product Principles

1. **O WhatsApp é o destino.** Toda página termina em um caminho curto para falar com a recepção.
2. **Mostrar quem atende.** Rosto, nome e especialidade reais geram mais confiança que slogans; a equipe e a estrutura são a prova da qualidade.
3. **Perto de casa é argumento, não detalhe.** Endereço, estacionamento e acessibilidade aparecem cedo e com clareza.
4. **Só afirmar o que é verdade.** Nada de números, depoimentos ou convênios sem confirmação do cliente.
