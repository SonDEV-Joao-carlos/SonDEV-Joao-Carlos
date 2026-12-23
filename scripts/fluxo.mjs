// Ferramentas organizadas pelo caminho do dado: entra, é conferido, fica registrado e aparece na tela.
import * as marcas from 'simple-icons';
import { cor, icone, n, svg, texto } from './base.mjs';

const CHAMA =
  'M12.600 1.5c.7 3.7 5.9 6.3 5.9 12.3a6.500 6.5 0 0 1-13 0c0-2.6 1.2-4.4 2.7-5.900.1 1.900.8 3.1 2 3.6-.6-3.900.2-7.5 2.4-10zM12 20.3a2.700 2.7 0 0 0 2.7-2.7c0-1.7-1.4-2.5-2.1-4-.8 1.4-3.3 2.2-3.3 4.2a2.600 2.6 0 0 0 2.7 2.5z';

const etapas = [
  { nome: 'Coletar', frase: 'O dado entra', itens: [['n8n', marcas.siN8n.path], ['Firecrawl', CHAMA]] },
  {
    nome: 'Conferir',
    frase: 'A regra valida',
    itens: [['TypeScript', marcas.siTypescript.path], ['Node.js', marcas.siNodedotjs.path], ['Fastify', marcas.siFastify.path]],
  },
  { nome: 'Registrar', frase: 'O histórico guarda', itens: [['PostgreSQL', marcas.siPostgresql.path], ['Supabase', marcas.siSupabase.path]] },
  {
    nome: 'Mostrar',
    frase: 'A tela responde',
    itens: [['React', marcas.siReact.path], ['Next.js', marcas.siNextdotjs.path], ['Tailwind CSS', marcas.siTailwindcss.path]],
  },
];

const T = 11;
const pct = (s) => `${n((s / T) * 100)}%`;
// Cada etapa acende por 1,5 s e a caixa leva 0,7 s até a próxima.
const inicio = (i) => 0.5 + i * 2.2;

// Depois de "Conferir", a caixa segue com o visto no lugar da fita.
const caixa = (x, y, conferida) =>
  `<g transform="translate(${n(x - 9)} ${n(y - 8)})"><rect width="18" height="16" rx="2.5" fill="${cor.menta}"/>` +
  (conferida
    ? `<path stroke="${cor.tinta}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5.400 8.3l2.500 2.5 4.7-5.3"/></g>`
    : `<path fill="#6fb487" d="M7 0h4v5.500h-4z"/></g>`);

export function fluxo(modo) {
  const deitado = modo === 'largo';
  const L = deitado ? { w: 846, h: 218, nw: 166, nh: 170, x: 24, y: 24, vao: 44.67 } : { w: 360, h: 520, nw: 312, nh: 100, x: 24, y: 24, vao: 24 };
  const pos = (i) => (deitado ? { x: L.x + i * (L.nw + L.vao), y: L.y } : { x: L.x, y: L.y + i * (L.nh + L.vao) });

  const no = (e, i) => {
    const { x, y } = pos(i);
    const caixaNo = (classe, stroke, fill) =>
      `<rect${classe && ` class="${classe}"`} x="${n(x + 0.75)}" y="${y + 0.75}" width="${L.nw - 1.5}" height="${L.nh - 1.5}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
    const lista = e.itens.map(([rotulo, path], k) => {
      const ix = deitado ? x + 18 : x + 170;
      const iy = deitado ? y + 78 + k * 28 : y + L.nh / 2 - (e.itens.length * 26) / 2 + 3 + k * 26;
      return icone(path, { x: ix, y: iy, tam: 19 }) + texto(rotulo, { x: ix + 29, y: iy + 14.6, tam: 15, peso: 520 });
    });
    const ty = deitado ? y + 34 : y + 46;
    return `
      ${caixaNo('', cor.linha, cor.painel)}
      ${caixaNo(`a${i}`, cor.menta, '#1f332a')}
      ${texto(e.nome, { x: x + 18, y: ty, tam: 20, peso: 700, esp: -0.02 })}
      ${texto(e.frase, { x: x + 18, y: ty + 20, tam: 13.5, peso: 450, fill: cor.cinza })}
      ${lista.join('')}`;
  };

  // Ligações entre as etapas e o trajeto da caixa em cada uma.
  const trechos = [0, 1, 2].map((i) => {
    const a = pos(i);
    return deitado
      ? { x1: a.x + L.nw, y1: a.y + L.nh / 2, x2: a.x + L.nw + L.vao, y2: a.y + L.nh / 2 }
      : { x1: a.x + 36, y1: a.y + L.nh, x2: a.x + 36, y2: a.y + L.nh + L.vao };
  });

  const eixo = deitado ? 'X' : 'Y';
  return svg({
    w: L.w,
    h: L.h,
    titulo: 'Ferramentas que uso em cada etapa',
    descricao: etapas.map((e) => `${e.nome}: ${e.itens.map(([r]) => r).join(', ')}`).join('. ') + '.',
    css: `
      ${etapas
        .map((_, i) => {
          const t = inicio(i);
          const sai = i === 3 ? T - 0.9 : t + 1.7;
          return `.a${i}{animation:a${i} ${T}s linear infinite}@keyframes a${i}{0%,${pct(t)}{opacity:0}${pct(t + 0.25)},${pct(sai)}{opacity:1}${pct(sai + 0.5)},100%{opacity:0}}`;
        })
        .join('')}
      ${trechos
        .map((_, i) => {
          const t = inicio(i) + 1.5;
          const mov = 'animation-timing-function:cubic-bezier(.5,0,.4,1)';
          return `.k${i}{animation:k${i} ${T}s linear infinite}@keyframes k${i}{0%,${pct(t)}{transform:translate${eixo}(-14px);opacity:0;${mov}}${pct(t + 0.12)}{opacity:1}${pct(t + 0.58)}{opacity:1}${pct(t + 0.7)},100%{transform:translate${eixo}(${n(L.vao + 14)}px);opacity:0}}`;
        })
        .join('')}`,
    defs: `<clipPath id="vaos">${trechos
      .map((t) => (deitado ? `<rect x="${n(t.x1)}" y="0" width="${L.vao}" height="${L.h}"/>` : `<rect x="0" y="${t.y1}" width="${L.w}" height="${L.vao}"/>`))
      .join('')}</clipPath>`,
    corpo: `
      <rect x=".5" y=".5" width="${L.w - 1}" height="${L.h - 1}" rx="17.5" fill="${cor.fundo}" stroke="${cor.linha}"/>
      ${trechos.map((t) => `<path stroke="${cor.borda}" stroke-width="2" d="M${n(t.x1)} ${t.y1}L${n(t.x2)} ${t.y2}"/>`).join('')}
      ${etapas.map(no).join('')}
      ${trechos.map((t) => `<circle cx="${n(t.x1)}" cy="${t.y1}" r="4" fill="${cor.borda}"/><circle cx="${n(t.x2)}" cy="${t.y2}" r="4" fill="${cor.borda}"/>`).join('')}
      <g clip-path="url(#vaos)">${trechos.map((t, i) => `<g class="k${i}" opacity="0">${caixa(t.x1, t.y1, i > 0)}</g>`).join('')}</g>`,
  });
}
