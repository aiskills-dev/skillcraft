# Skill: vídeo vertical de mini aula (skillcraft)

Transforma um tema técnico em um MP4 9:16 curto, narrado em PT-BR, com legendas palavra a palavra, SFX curtos (sem música). A revisão humana vem antes de qualquer postagem.

## Entradas
| Entrada | O que é | Exemplo |
|---|---|---|
| tema | o assunto em uma frase | "como gerar o card do rewindcraft" |
| público | quem assiste e o que já sabe | devs iniciantes, PT-BR |
| estilo | tema visual do motor | `lime` (claro) ou `neon` (escuro) |
| fonte dos fatos | onde cada número e comando foi visto | repo, README, site, saída real do terminal |

## Saídas
1. MP4 9:16 (`out/<projeto>/<projeto>.mp4`)
2. Roteiro de narração (`roteiro.txt`)
3. Legenda do post (texto curto, sem prometer nada que o vídeo não mostra), escrita à parte e mostrada junto

## Passo a passo
1. Reúna os fatos na fonte. Anote de onde veio cada número, comando e nome.
2. Escreva o roteiro: um passo por cena, frases curtas (até 15 palavras), gancho na primeira. Veja `docs/techniques.md`.
3. Crie `examples/<projeto>/script.json` (frases + cena) e `scenes.js` (cenas com `scene()`, `beat()`, `card()`, `an()`, `TICKS`, `WT()`). Use `examples/rewindcraft` como modelo.
4. Rode `python3 make.py examples/<projeto> --theme lime`.
5. Faça as checagens abaixo. Corrija e rode de novo.
6. Entregue ao humano para revisão: MP4, roteiro, legenda do post, e a lista do que foi conferido e do que não foi.

## Checagens antes de entregar (todas obrigatórias)
- Cada número, comando, nome e URL no vídeo bate com a fonte. Dado de exemplo de outra pessoa vem de fonte pública e é dito como exemplo. Dado que muda (contagens ao vivo) leva a data de quando foi lido, ou é recalculado antes de renderizar.
- Ouvir o áudio inteiro: pronúncia de siglas e nomes, pausas, volume da música contra a voz.
- Amostrar quadros: um por cena, mais cada troca de cena e o último. Procurar texto cortado, sobreposição, elemento fora da tela, legenda travada.
- Nada de logo, personagem ou texto copiado de terceiros. Mascote e arte são originais.
- Aviso de privacidade: a voz Edge TTS manda o texto do roteiro ao serviço da Microsoft. Não ponha dado pessoal ou segredo no roteiro.
- Descrever só o que o projeto faz hoje (README, UI e comportamento reais).

## Revisão e postagem
Quem pediu o vídeo revisa antes de tudo. O motor nunca posta. Postar é decisão de uma pessoa, em cada rede.

## Limites conhecidos
- Cenas são escritas em JS (não há editor visual).
- Voz Edge TTS é a mais robótica do pipeline. Troque os `s{i}.mp3` por outra voz mantendo os tempos de palavra, ou reestime os tempos por frase.
- Sem objetos 3D ou ilustrações complexas: use vetor/CSS ou prints reais.

## Áudio
Antes de entregar, leia a seção "Armadilhas de áudio" em docs/techniques.md (sem pad, sem batida, sem pop com tom caindo, sem whoosh repetido, ding só 1 a 3 vezes) e peça ao usuário para ouvir.
