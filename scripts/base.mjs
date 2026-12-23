// Peças compartilhadas: cores, texto convertido em traçado, ícones e moldura do SVG.
//
// O texto vira <path> porque o GitHub serve os SVGs com uma política de segurança
// que bloqueia fontes embutidas. Em traçado, o resultado é igual em qualquer aparelho.
import { createRequire } from 'node:module';
import * as fontkit from 'fontkit';

export const cor = {
  fundo: '#101917',
  painel: '#172421',
  linha: '#32433d',
  borda: '#577764',
  papel: '#f1f5ef',
  cinza: '#b0c0b8',
  menta: '#a8e6bb',
  tinta: '#11251a',
  laser: '#ff5c4d',
};

const require = createRequire(import.meta.url);
const archivo = fontkit.openSync(
  require.resolve('@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'),
);

const variacoes = new Map();
function variacao(peso, largura) {
  const chave = `${peso}/${largura}`;
  if (!variacoes.has(chave)) {
    variacoes.set(chave, archivo.getVariation({ wght: peso, wdth: largura }));
  }
  return variacoes.get(chave);
}

export const n = (v) => {
  const s = (Math.round(v * 100) / 100).toString();
  return s.replace(/^(-?)0\./, '$1.');
};

// Une números no formato mais curto aceito pelo atributo "d".
const junta = (nums) =>
  nums.reduce((s, v) => {
    const t = n(v);
    return s + (s && !t.startsWith('-') ? ' ' : '') + t;
  }, '');

const letra = { moveTo: 'm', lineTo: 'l', quadraticCurveTo: 'q', bezierCurveTo: 'c' };

function compor(str, { tam, peso = 500, largura = 100, esp = 0 }) {
  const { glyphs, positions } = variacao(peso, largura).layout(str);
  const k = tam / archivo.unitsPerEm;
  let caneta = 0;
  const letras = glyphs.map((g, i) => {
    const item = { g, x: caneta + positions[i].xOffset * k };
    caneta += positions[i].xAdvance * k + esp * tam;
    return item;
  });
  return { letras, k, total: caneta - esp * tam };
}

export const medir = (str, estilo) => compor(str, estilo).total;

/**
 * Texto em traçado. `ancora`: inicio | meio | fim. `esp` é o espacejamento em "em".
 * As coordenadas ficam nas unidades inteiras da fonte (mais leve e sem perda) e a escala vai no transform.
 */
export function texto(str, { x = 0, y = 0, fill = cor.papel, ancora = 'inicio', ...estilo }) {
  const { letras, k, total } = compor(str, estilo);
  const x0 = x - (ancora === 'meio' ? total / 2 : ancora === 'fim' ? total : 0);
  let d = '';
  let px = 0;
  let py = 0;
  let ini = [0, 0];
  for (const { g, x: gx } of letras) {
    for (const { command, args } of g.path.commands) {
      if (command === 'closePath') {
        d += 'z';
        [px, py] = ini;
        continue;
      }
      const nums = [];
      let fim = [px, py];
      for (let i = 0; i < args.length; i += 2) {
        fim = [Math.round(gx / k + args[i]), Math.round(args[i + 1])];
        nums.push(fim[0] - px, fim[1] - py);
      }
      // O primeiro "m" relativo equivale a um "M" absoluto a partir de 0,0.
      d += letra[command] + junta(nums);
      [px, py] = fim;
      if (command === 'moveTo') ini = fim;
    }
  }
  const escala = Number(k.toFixed(5)).toString().replace(/^0/, '');
  return `<path fill="${fill}" transform="translate(${n(x0)} ${n(y)})scale(${escala} -${escala})" d="${d}"/>`;
}

/** Ícone 24×24 (simple-icons ou traçado próprio) reposicionado e com tamanho definido. */
export const icone = (path, { x, y, tam, fill = cor.papel, attrs = '' }) =>
  `<path fill="${fill}"${attrs && ` ${attrs}`} transform="translate(${n(x)} ${n(y)}) scale(${n(tam / 24)})" d="${path}"/>`;

/**
 * Moldura: título e descrição acessíveis. Sem animação, a cena aparece no estado final.
 * O endereço com "#parado" desliga o movimento: o README usa isso para quem pede menos animação,
 * já que o Chrome não repassa essa preferência para dentro de uma imagem.
 */
export function svg({ w, h, titulo, descricao, defs = '', css = '', corpo }) {
  const enxuga = (s) => s.replace(/\n\s*/g, '').trim();
  return `<svg id="parado" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" aria-labelledby="t d">
<title id="t">${titulo}</title>
<desc id="d">${descricao}</desc>
${css && `<style>@media (prefers-reduced-motion:no-preference){${enxuga(css)}}:target *{animation:none!important}</style>\n`}${defs && `<defs>${enxuga(defs)}</defs>\n`}${enxuga(corpo)}
</svg>
`;
}
