#!/usr/bin/env python3
"""Creates examples/anim-<style>/ (script.json + scenes.js) for the nine animation styles."""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
S = {
 "papercut": ("recorte de papel", ["Camadas de papel", "com sombra."], [("Camadas", "cada peça tem sombra própria"), ("Passos curtos", "o movimento sai em 12 quadros por segundo"), ("Borda irregular", "como se fosse cortado à mão")], ["Papel", "em", "movimento."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "chalkboard": ("lousa de giz", ["Aula", "na lousa."], [("Traço de giz", "o desenho aparece sendo riscado"), ("Fundo verde", "com poeira e manchas leves"), ("Letra manual", "cada palavra com borda irregular")], ["Giz", "e", "lousa."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "clay": ("massinha", ["Personagens", "de massinha."], [("Formas macias", "luz e sombra dão volume"), ("Quadro a quadro", "movimento em 10 quadros por segundo"), ("Tremida leve", "cada quadro varia um pouco")], ["Feito", "de", "massinha."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "isometric": ("isométrico", ["Blocos", "isométricos."], [("Três faces", "cada cubo tem luz, meia sombra e sombra"), ("Pilha", "os blocos caem um a um"), ("Grade", "o chão segue o mesmo ângulo")], ["Tudo", "em", "ângulo."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "collage": ("colagem", ["Colagem", "de recortes."], [("Recortes", "retângulos, papel rasgado e fita"), ("Palavras soltas", "cada uma em um bilhete inclinado"), ("Pontilhado", "textura de impressão por cima")], ["Cole", "e", "recorte."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "lowpoly": ("low-poly", ["Mundo", "de triângulos."], [("Malha", "o cenário é uma rede de triângulos"), ("Faces", "cada triângulo tem a sua cor"), ("Entrada", "as peças giram e encaixam")], ["Poucos", "triângulos."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "anime": ("estilo anime", ["Estilo", "anime."], [("Linhas de velocidade", "raios girando atrás do personagem"), ("Contorno grosso", "traço preto e sombra rosa"), ("Quadros curtos", "12 quadros por segundo")], ["Ação", "em", "destaque."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "flat": ("movimento plano", ["Formas", "planas."], [("Cores chapadas", "sem degradê e sem textura"), ("Formas simples", "círculo, quadrado e triângulo"), ("Rotação e escala", "cada forma entra girando")], ["Simples", "e", "limpo."], ["Mesmo", "motor."], ["Outro", "visual."]),
 "kinetic": ("tipografia cinética", ["O texto", "é a cena."], [("Palavras gigantes", "ocupam a tela inteira"), ("Entrada lateral", "cada linha vem de um lado"), ("Contorno e preenchimento", "alterna a cada linha")], ["Texto", "em", "movimento."], ["Mesmo", "motor."], ["Outro", "visual."]),
}
SENT = {
 "papercut": ["Estilo recorte de papel.", "Primeiro: camadas, cada uma com a sua sombra.", "Segundo: o movimento sai em passos curtos.", "Terceiro: a borda é irregular, como cortada à mão.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "chalkboard": ["Estilo lousa de giz.", "Primeiro: o desenho aparece sendo riscado.", "Segundo: fundo verde com poeira leve.", "Terceiro: a letra tem borda irregular.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "clay": ["Estilo massinha.", "Primeiro: formas macias, com luz e sombra.", "Segundo: movimento quadro a quadro.", "Terceiro: uma tremida leve a cada quadro.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "isometric": ["Estilo isométrico.", "Primeiro: cada cubo tem três faces.", "Segundo: os blocos caem um a um.", "Terceiro: o chão segue o mesmo ângulo.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "collage": ["Estilo colagem.", "Primeiro: recortes, papel rasgado e fita.", "Segundo: palavras em bilhetes inclinados.", "Terceiro: textura pontilhada por cima.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "lowpoly": ["Estilo low-poly.", "Primeiro: o cenário é uma malha de triângulos.", "Segundo: cada triângulo tem a sua cor.", "Terceiro: as peças giram e encaixam.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "anime": ["Estilo anime.", "Primeiro: linhas de velocidade girando.", "Segundo: contorno grosso e sombra rosa.", "Terceiro: doze quadros por segundo.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "flat": ["Estilo movimento plano.", "Primeiro: cores chapadas, sem degradê.", "Segundo: círculo, quadrado e triângulo.", "Terceiro: cada forma entra girando.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
 "kinetic": ["Estilo tipografia cinética.", "Primeiro: palavras gigantes ocupam a tela.", "Segundo: cada linha entra por um lado.", "Terceiro: contorno e preenchimento alternam.", "Mesmo motor do skillcraft, outro visual.", "Feito em código."],
}
for st, (kick, hook, pts, mid, o1, o2) in S.items():
    d = ROOT / "examples" / f"anim-{st}"; d.mkdir(parents=True, exist_ok=True)
    sc = [0, 1, 1, 1, 2, 2]
    (d / "script.json").write_text(json.dumps({"voice": "pt-BR-AntonioNeural", "rate": "+4%", "sentences": [{"scene": s, "text": t} for s, t in zip(sc, SENT[st])]}, ensure_ascii=False, indent=1) + "\n")
    w = lambda ws: [[x, i == len(ws) - 1] for i, x in enumerate(ws)]
    (d / "scenes.js").write_text(f"// anim-{st}: skillcraft animation style '{st}' (see skillcraft/styles.js). Run: python3 make.py examples/anim-{st} --style {st}\nSTY.standard({json.dumps({'kick': kick, 'hook': w(hook), 'points': pts, 'mid': w(mid), 'outro1': w(o1), 'outro2': w(o2)}, ensure_ascii=False)});\n")
print("ok")
