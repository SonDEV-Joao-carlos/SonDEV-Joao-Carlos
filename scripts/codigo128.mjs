// Código de barras Code 128 (conjunto B): gera barras que um leitor de verdade consegue ler.
import { n } from './base.mjs';

const PADROES =
  '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(
    ' ',
  );
const INICIO_B = 104;
const FIM = 106;

export function codigo128(str) {
  const valores = [...str].map((c) => c.charCodeAt(0) - 32);
  const soma = valores.reduce((s, v, i) => s + v * (i + 1), INICIO_B) % 103;
  const larguras = [INICIO_B, ...valores, soma, FIM].flatMap((v) => [...PADROES[v]].map(Number));
  return { larguras, modulos: larguras.reduce((a, b) => a + b, 0) };
}

/** Desenha as barras como um único <path>. `modulo` é a largura da barra mais fina. */
export function barras(str, { x, y, h, modulo, fill }) {
  let cx = x;
  let d = '';
  codigo128(str).larguras.forEach((l, i) => {
    const w = l * modulo;
    if (i % 2 === 0) d += `M${n(cx)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
    cx += w;
  });
  return `<path fill="${fill}" d="${d}"/>`;
}
