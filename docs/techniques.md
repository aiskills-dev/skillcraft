# Técnicas de vídeo curto vertical (regras do motor)

Extraídas de 8 vídeos de referência de mini aula em PT-BR (só técnica, nenhum personagem, marca ou texto copiado). Cada regra diz o que fazer e onde está no motor.

## Ritmo
- Mude algo na tela a cada 2 a 3 s, mesmo dentro da mesma frase. Frase longa = vários "beats" (`beat()`), cada um com seu título.
- Gere a narração frase a frase e controle a pausa (0,14 s entre frases, 0,5 s entre cenas). Pausa longa do TTS mata o ritmo.
- 40 a 60 s é suficiente. Um passo por cena.

## Entrada e saída de elementos
- Nada aparece parado. Entrada: `rise` (sobe 30 px + desfoque que some), `pop` (escala 0,55 para 1 com overshoot), `slideL/slideR`. Duração 0,45 a 0,6 s.
- Overshoot (`easeOutBack`) para itens pequenos (selos, chips). `easeOutCubic` para cartões grandes.
- Construa a tela por partes, na hora da palavra falada: `WT(frase, "palavra")` devolve o instante em que a palavra começa.
- Números contam de 0 ao valor (1 s, `easeOutCubic`). Barras crescem. Digitação a 8 caracteres por s com clique de tecla.
- Cursor sempre se move com ease in-out e "clica" (botão encolhe 6% por 0,12 s + som).

## Título e legenda
- Título no topo por beat: kicker pequeno (itálico serifado no tema lime, mono no neon) + frase grande em 2 pesos. A palavra-chave vai em destaque (marca-texto verde-limão no lime, cor no neon). Palavras entram em sequência (70 ms entre elas, subindo com desfoque).
- Legenda embaixo: 4 palavras por vez, a palavra falada com marca-texto. Fonte 36 px, sem caixa pesada.
- Máximo 3 linhas de título, máximo 10 palavras.

## Evidência real
- Mostre print real da fonte (README, página) dentro de moldura arredondada, com marca-texto varrendo a frase importante (0,7 s) e pílula com a URL embaixo. É isso que dá credibilidade.
- Selos e adesivos inclinados (MIT, GRÁTIS, estrelas) entram com `pop`, rotação de 5 a 6 graus.
- Contador de progresso: pílula "PASSO 2 / 4" no topo do palco e bolinhas de progresso embaixo.

## Câmera e transição
- Zoom lento de 5% por cena no palco inteiro. Entrada de cena: sobe 50 px com fade 0,5 s. Saída: sobe 40 px com fade 0,35 s.
- Brilho/luz de fundo muda de cor por cena (tema neon) ou faixas de luz suaves fixas (tema lime).

## Som
- Pop em cada elemento que entra, tecla na digitação, clique no botão, whoosh na troca de cena (0,2 s antes), ding no resultado.
- Sem música com direitos. O motor não usa música: só efeitos curtos sintetizados.

## Mascote
- Reage: pula nos momentos de resultado, pisca a cada ~3,4 s, boca abre só nas palavras faladas, acena no início e no fim. Sempre original.

## Fofura (da ref de cartões macios)
- Cantos bem arredondados, sombra suave grande, cartão branco com pouco texto, brilhos em estrela nos momentos de resultado, mascote pequeno e simpático.

## Fim
- Fecha com ação clara: URL do repo + botão. Sem prometer o que o projeto não faz.

## Armadilhas de áudio (aprendido com o Marlon)

Regras para o som dos vídeos. Todas vieram de reclamações reais de quem ouviu:

1. Sem pad de música com troca de acorde ou subida e descida de volume. Ele "respira" e soa como "han han". Ou sem música, ou um fundo contínuo, bem baixo, sem troca de acorde.
2. Sem batida percussiva. Um pulso a cada meio segundo vira "pá pá pá".
3. Sem efeito "pop" com tom caindo, repetido 13 a 30 vezes. Soa como "uá uá uá".
4. Sem whoosh repetido. Se usar, no máximo nas trocas de cena e bem baixo.
5. Use blips curtos de tom fixo (cerca de 40 ms), tick ou tecla na entrada dos elementos, o clique do botão, e um ding suave só 1 a 3 vezes por vídeo.
6. Os efeitos seguem a animação da cena, nunca um intervalo fixo, para não formar ritmo.
7. Antes de entregar, conte os efeitos por tipo (events.json). O que mais repete é o suspeito número um.
8. Sempre peça para o usuário ouvir e confirmar o som. Medir volume não substitui ouvir.
