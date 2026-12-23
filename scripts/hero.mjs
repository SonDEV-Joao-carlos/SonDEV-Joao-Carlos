// Banner: o ponto final de "Carlos." é o leitor. Ele lê a etiqueta e libera a situação.
import { cor, medir, n, svg, texto } from './base.mjs';
import { barras, codigo128 } from './codigo128.mjs';

const CODIGO = 'SonDEV';
const CARGO = 'Estudante de Engenharia de Software';
const FRASE = ['Automação, dados e web, com a prática', 'de quem já conferiu estoque.'];
const SITUACAO = 'Disponível para estágio';

const NOME = { peso: 760, largura: 100, esp: -0.055 };

const layouts = {
  largo: {
    w: 846,
    h: 336,
    nome: { x: 38, y1: 115, y2: 207, tam: 102 },
    cargo: { x: 41, y: 254, tam: 20 },
    frase: { x: 41, y: 282, tam: 15.5 },
    etiqueta: { x: 512, y: 37, w: 292, h: 262, giro: 2.5 },
  },
  estreito: {
    w: 360,
    h: 560,
    nome: { x: 22, y1: 86, y2: 160, tam: 82 },
    cargo: { x: 24, y: 199, tam: 17.5 },
    frase: { x: 24, y: 225, tam: 15.5 },
    etiqueta: { x: 24, y: 274, w: 312, h: 262, giro: 0 },
  },
};

function etiqueta({ x, y, w, h }) {
  const { modulos } = codigo128(CODIGO);
  const modulo = Math.floor(((w - 32) / modulos) * 20) / 20;
  const bw = modulos * modulo;
  const bx = x + (w - bw) / 2;
  const by = y + 44;
  const bh = 78;
  const regua1 = by + bh + 28; // acima de origem e destino
  const regua2 = regua1 + 62; // acima da situação
  const meio = x + w / 2;
  const cy = (regua2 + y + h) / 2;
  const campo = (rotulo, valor, cx) =>
    texto(rotulo, { x: cx, y: regua1 + 18, tam: 13, peso: 550, largura: 80, fill: cor.tinta }) +
    texto(valor, { x: cx - 1, y: regua1 + 49.5, tam: 36, peso: 800, largura: 66, esp: -0.01, fill: cor.tinta });
  const situacao = { x: x + 48, y: cy + 6.5, tam: 19.5, peso: 750, largura: 80, fill: cor.tinta };

  return {
    barras: { x: bx, y: by, w: bw, h: bh },
    corpo: `
      <g clip-path="url(#recorte)">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor.papel}"/>
        <rect class="faixa" x="${x}" y="${regua2}" width="${w}" height="${n(y + h - regua2)}" fill="${cor.menta}"/>
      </g>
      ${texto('Transferência', { x: bx, y: y + 30, tam: 18, peso: 750, largura: 78, fill: cor.tinta })}
      ${texto('1 unidade', { x: bx + bw, y: y + 30, tam: 14, peso: 550, largura: 80, ancora: 'fim', fill: cor.tinta })}
      ${barras(CODIGO, { x: bx, y: by, h: bh, modulo, fill: cor.tinta })}
      ${texto(CODIGO, { x: meio, y: by + bh + 18, tam: 14, peso: 600, largura: 90, esp: 0.34, ancora: 'meio', fill: cor.tinta })}
      <path stroke="${cor.tinta}" stroke-width="2" d="M${x} ${regua1}h${w}M${x} ${regua2}h${w}M${meio} ${regua1}V${regua2}"/>
      ${campo('Origem', 'Estoque', bx)}
      ${campo('Destino', 'Software', meio + 14)}
      <g class="espera" opacity="0">
        <circle cx="${x + 29}" cy="${n(cy)}" r="8" stroke="${cor.tinta}" stroke-width="2" stroke-dasharray="3 3.28"/>
        ${texto('Aguardando leitura', situacao)}
      </g>
      <g class="pronto">
        <circle cx="${x + 29}" cy="${n(cy)}" r="11" fill="${cor.tinta}"/>
        <path class="visto" stroke="${cor.menta}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1" d="M${x + 24} ${n(cy + 0.5)}l3.6 3.6 6.6-7.4"/>
        ${texto(SITUACAO, situacao)}
      </g>`,
    recorte: `<clipPath id="recorte"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/></clipPath>`,
  };
}

export function hero(modo) {
  const L = layouts[modo];
  const e = etiqueta(L.etiqueta);
  const b = e.barras;

  // O leitor ocupa o lugar do ponto final do nome.
  const raio = L.nome.tam * 0.088;
  const S = {
    x: L.nome.x + medir('Carlos', { ...NOME, tam: L.nome.tam }) + raio * 1.35,
    y: L.nome.y2 - raio,
  };

  // A linha do laser desce, sobe e para no meio do código. O feixe é um triângulo que
  // acompanha a linha: esticar em Y a partir do leitor dá exatamente a posição certa.
  const topo = b.y + 8;
  const base = b.y + b.h - 8;
  const centro = (topo + base) / 2;
  const x1 = b.x - 14;
  const x2 = b.x + b.w + 14;
  const desloca = (y) => `translateY(${n(y - centro)}px)`;
  const estica = (y) => `scaleY(${n((y - S.y) / (centro - S.y))})`;
  const varredura = (f) => {
    const suave = 'animation-timing-function:cubic-bezier(.45,0,.55,1)';
    return `0%,7%{transform:${f(topo)};${suave}}15%{transform:${f(base)};${suave}}23%{transform:${f(topo)};${suave}}29%,100%{transform:none}`;
  };

  const et = L.etiqueta;
  return svg({
    w: L.w,
    h: L.h,
    titulo: 'João Carlos, estudante de Engenharia de Software',
    descricao: `Um laser sai do ponto final do nome e lê uma etiqueta de estoque. Origem: Estoque. Destino: Software. Situação: ${SITUACAO}.`,
    defs: `
      <clipPath id="painel"><rect width="${L.w}" height="${L.h}" rx="18"/></clipPath>
      ${e.recorte}
      <linearGradient id="gfeixe" gradientUnits="userSpaceOnUse" x1="${n(S.x)}" y1="${n(S.y)}" x2="${n((x1 + x2) / 2)}" y2="${n(centro)}">
        <stop stop-color="${cor.laser}" stop-opacity=".5"/>
        <stop offset="1" stop-color="${cor.laser}" stop-opacity=".12"/>
      </linearGradient>
      <linearGradient id="gbrilho" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="${cor.laser}" stop-opacity="0"/>
        <stop offset=".5" stop-color="${cor.laser}" stop-opacity=".45"/>
        <stop offset="1" stop-color="${cor.laser}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="ghalo">
        <stop stop-color="${cor.laser}" stop-opacity=".7"/>
        <stop offset="1" stop-color="${cor.laser}" stop-opacity="0"/>
      </radialGradient>`,
    css: `
      .liga,.linha,.feixe,.espera,.pronto,.faixa,.visto,.bipe{animation:liga 12s linear infinite}
      .linha{animation-name:linha}
      .feixe{animation-name:feixe;transform-origin:${n(S.x)}px ${n(S.y)}px}
      .espera{animation-name:espera}
      .pronto{animation-name:pronto}
      .faixa{animation-name:faixa;transform-origin:${et.x}px 0}
      .visto{animation-name:visto;stroke-dasharray:1}
      .bipe{animation-name:bipe;transform-origin:${n(S.x)}px ${n(S.y)}px}
      @keyframes liga{0%,5%{opacity:0}6%,30%{opacity:1}31.5%,100%{opacity:0}}
      @keyframes linha{${varredura(desloca)}}
      @keyframes feixe{${varredura(estica)}}
      @keyframes espera{0%,30%{opacity:1}31.5%,97.5%{opacity:0}100%{opacity:1}}
      @keyframes pronto{0%,31%{opacity:0}33%,95.5%{opacity:1}97.5%,100%{opacity:0}}
      @keyframes faixa{0%,30.5%{transform:scaleX(0);opacity:1;animation-timing-function:cubic-bezier(.2,.8,.2,1)}36%,95.5%{transform:none;opacity:1}98%,100%{transform:none;opacity:0}}
      @keyframes visto{0%,33%{stroke-dashoffset:1;animation-timing-function:cubic-bezier(.3,.7,.3,1)}37%,100%{stroke-dashoffset:0}}
      @keyframes bipe{0%,30.5%{transform:none;opacity:0}31%{transform:none;opacity:.9;animation-timing-function:cubic-bezier(.1,.7,.3,1)}40%,100%{transform:scale(3.6);opacity:0}}`,
    corpo: `
      <g clip-path="url(#painel)">
        <rect width="${L.w}" height="${L.h}" fill="${cor.fundo}"/>
        <g transform="rotate(${et.giro} ${et.x + et.w / 2} ${et.y + et.h / 2})">${e.corpo}</g>
        <g class="liga" opacity="0">
          <circle cx="${n(S.x)}" cy="${n(S.y)}" r="${n(raio * 3.4)}" fill="url(#ghalo)"/>
          <path class="feixe" fill="url(#gfeixe)" d="M${n(S.x)} ${n(S.y)}L${n(x1)} ${n(centro)}H${n(x2)}z"/>
          <g class="linha">
            <rect x="${n(x1)}" y="${n(centro - 15)}" width="${n(x2 - x1)}" height="30" fill="url(#gbrilho)"/>
            <path stroke="${cor.laser}" stroke-width="2.2" stroke-linecap="round" d="M${n(x1)} ${n(centro)}H${n(x2)}"/>
          </g>
        </g>
        ${texto('João', { ...NOME, x: L.nome.x, y: L.nome.y1, tam: L.nome.tam })}
        ${texto('Carlos', { ...NOME, x: L.nome.x, y: L.nome.y2, tam: L.nome.tam, fill: cor.menta })}
        <circle class="bipe" cx="${n(S.x)}" cy="${n(S.y)}" r="${n(raio)}" stroke="${cor.menta}" stroke-width="1.6" opacity="0"/>
        <circle cx="${n(S.x)}" cy="${n(S.y)}" r="${n(raio)}" fill="${cor.menta}"/>
        <circle class="liga" cx="${n(S.x)}" cy="${n(S.y)}" r="${n(raio)}" fill="${cor.laser}" opacity="0"/>
        ${texto(CARGO, { ...L.cargo, peso: 620, esp: -0.012 })}
        ${FRASE.map((linha, i) => texto(linha, { x: L.frase.x, y: L.frase.y + i * 21, tam: L.frase.tam, peso: 420, fill: cor.cinza })).join('')}
      </g>
      <rect x=".5" y=".5" width="${L.w - 1}" height="${L.h - 1}" rx="17.5" stroke="${cor.linha}"/>`,
  });
}
