// Cards dos projetos. Cada cena mostra o que o projeto faz; sem animação, ela fica no estado final.
import qrcode from 'qrcode-generator';
import { cor, n, svg, texto } from './base.mjs';

// No computador os cards ficam lado a lado: a folga transparente à direita e embaixo é o vão entre eles.
const formatos = {
  largo: { W: 400, M: 24, folga: [8, 6] },
  estreito: { W: 360, M: 20, folga: [0, 6] },
};
const H = 298;

const miudo = { tam: 13, peso: 500, largura: 88, fill: cor.cinza };
const VISTO = 'l3.4 3.4 6.2-7';

/** Porcentagem do ciclo a partir de segundos. */
const pct = (s, ciclo) => `${n((s / ciclo) * 100)}%`;

function visto(cx, cy, r, classe = '') {
  return `<g class="${classe}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor.menta}"/>
    <path stroke="${cor.tinta}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M${n(cx - 4.7)} ${n(cy + 0.4)}${VISTO}"/>
  </g>`;
}

function card({ W, M, folga }, { nome, situacao, extra = '', descricao, tecnologias, cena, css, resumo }) {
  const bx = W - M - 15;
  return svg({
    w: W + folga[0],
    h: H + folga[1],
    titulo: nome,
    descricao: resumo,
    css,
    corpo: `
      <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="15.5" fill="${cor.fundo}" stroke="${cor.linha}"/>
      ${texto(situacao, { ...miudo, x: M, y: 29 })}
      ${extra}
      ${cena}
      ${texto(nome, { x: M - 1, y: 206, tam: 24, peso: 720, esp: -0.028 })}
      <circle cx="${bx}" cy="198" r="15" fill="${cor.painel}" stroke="${cor.linha}"/>
      <path stroke="${cor.menta}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M${bx - 4.5} 202.5l9-9m-7.2 0h7.200v7.200"/>
      ${descricao.map((l, i) => texto(l, { x: M, y: 231 + i * 20, tam: 15, peso: 430, fill: cor.papel })).join('')}
      ${texto(tecnologias, { x: M, y: 277, tam: 13.5, peso: 480, largura: 92, fill: cor.menta })}`,
  });
}

// SonDev Commerce: pedido, PIX e entrega. O QR code abre a página do projeto no portfólio.
function sondevCommerce(f) {
  const { W, M } = f;
  const estreito = W < 400;
  const T = 11;
  const qr = qrcode(0, 'L');
  qr.addData('https://sondev-joao-carlos.github.io/#sondev-commerce');
  qr.make();
  const q = qr.getModuleCount();
  const lado = 112;
  const mod = 3.2;
  const ox = M + (lado - q * mod) / 2;
  const oy = 46 + (lado - q * mod) / 2;
  let d = '';
  for (let l = 0; l < q; l++) {
    for (let c = 0; c < q; c++) {
      if (!qr.isDark(l, c)) continue;
      let fim = c;
      while (fim + 1 < q && qr.isDark(l, fim + 1)) fim++;
      const w = (fim - c + 1) * mod;
      d += `M${n(ox + c * mod)} ${n(oy + l * mod)}h${n(w)}v${mod}h${n(-w)}z`;
      c = fim;
    }
  }
  const cx = M + lado + (estreito ? 31 : 39);
  const etapas = [
    { rotulo: 'Pedido criado', y: 66, t: 0.8 },
    { rotulo: 'PIX confirmado no banco', y: 102, t: 2.6 },
    { rotulo: 'Entrega automática', y: 138, t: 4.4 },
  ];
  return card(f, {
    nome: 'SonDev Commerce',
    situacao: 'Em fase beta, código privado',
    extra: texto('166 testes automatizados', { ...miudo, x: W - M, y: 29, ancora: 'fim' }),
    descricao: ['Loja dentro do Discord, com catálogo, PIX', 'confirmado no banco e entrega automática.'],
    tecnologias: 'TypeScript, Node.js, discord.js e PostgreSQL',
    resumo: 'Um pedido passa por três etapas: pedido criado, PIX confirmado no banco e entrega automática.',
    css: `
      ${etapas
        .map(
          ({ t }, i) => `
      .e${i},.r${i}{animation:e${i} ${T}s linear infinite}
      .e${i}{transform-origin:${cx}px ${etapas[i].y}px}
      .r${i}{animation-name:r${i}}
      @keyframes e${i}{0%,${pct(t, T)}{opacity:0;transform:scale(.5);animation-timing-function:cubic-bezier(.2,1.5,.4,1)}${pct(t + 0.4, T)},${pct(T - 0.7, T)}{opacity:1;transform:none}${pct(T - 0.3, T)},100%{opacity:0;transform:none}}
      @keyframes r${i}{0%,${pct(t, T)}{opacity:.45}${pct(t + 0.4, T)},${pct(T - 0.7, T)}{opacity:1}${pct(T - 0.3, T)},100%{opacity:.45}}`,
        )
        .join('')}
      .trilho{animation:trilho ${T}s linear infinite;transform-origin:0 ${etapas[0].y}px}
      @keyframes trilho{0%,${pct(1.4, T)}{transform:scaleY(0)}${pct(2.6, T)},${pct(3.2, T)}{transform:scaleY(.5)}${pct(4.4, T)},${pct(T - 0.7, T)}{transform:none;opacity:1}${pct(T - 0.3, T)},100%{transform:none;opacity:0}}
      .selo{animation:e1 ${T}s linear infinite;transform-origin:${M + lado - 3}px ${46 + lado - 3}px}`,
    cena: `
      <rect x="${M}" y="46" width="${lado}" height="${lado}" rx="9" fill="${cor.papel}"/>
      <path fill="${cor.tinta}" d="${d}"/>
      <g class="selo"><circle cx="${M + lado - 3}" cy="${46 + lado - 3}" r="15" fill="${cor.fundo}"/>${visto(M + lado - 3, 46 + lado - 3, 11)}</g>
      <path stroke="${cor.linha}" stroke-width="2" d="M${cx} ${etapas[0].y}V${etapas[2].y}"/>
      <path class="trilho" stroke="${cor.menta}" stroke-width="2" d="M${cx} ${etapas[0].y}V${etapas[2].y}"/>
      ${etapas
        .map(
          ({ rotulo, y }, i) => `
        <circle cx="${cx}" cy="${y}" r="10" fill="${cor.fundo}" stroke="${cor.borda}" stroke-width="1.6"/>
        ${visto(cx, y, 11, `e${i}`)}
        <g class="r${i}">${texto(rotulo, { x: cx + (estreito ? 19 : 22), y: y + 5.3, tam: 15.5, peso: 560, largura: estreito ? 85 : 96 })}</g>`,
        )
        .join('')}`,
  });
}

// JC Stock Pro: uma caixa muda de endereço, os saldos acompanham e o histórico registra. Depois, o estorno.
function jcStockPro(f) {
  const { W, M } = f;
  const T = 12;
  const vao = (W - 2 * M) / 4;
  const recuo = (vao - 66) / 2;
  const niveis = [
    { letra: 'A', viga: 90, saldos: [4, 2, 5, 2] },
    { letra: 'B', viga: 147, saldos: [5, 2, 4, 3] },
  ];
  const cw = 20;
  const ch = 17;
  const vaga = (col, i) => ({ dx: M + col * vao + recuo + (i % 3) * 23, dy: -(Math.floor(i / 3) + 1) * (ch + 1) });
  const caixa = (x, y, fill, fita) =>
    `<rect x="${n(x)}" y="${n(y)}" width="${cw}" height="${ch}" rx="2" fill="${fill}"/><path fill="${fita}" d="M${n(x + 8)} ${n(y)}h4v6h-4z"/>`;
  let estante = '';
  let etiquetas = '';
  niveis.forEach(({ letra, viga, saldos }, nivel) => {
    estante += `<rect x="${M - 3}" y="${viga}" width="${vao * 4 + 6}" height="16" rx="2" fill="${cor.linha}"/>`;
    saldos.forEach((saldo, col) => {
      const movel = nivel === 1 && col === 3;
      for (let i = 0; i < saldo - (movel ? 1 : 0); i++) {
        const v = vaga(col, i);
        estante += caixa(v.dx, viga + v.dy, '#5b7a69', '#7d9c8a');
      }
      const x = M + col * vao;
      const num = (valor, classe = '', attrs = '') =>
        `<g class="${classe}"${attrs}>${texto(String(valor), { x: x + vao - recuo, y: viga + 12.3, tam: 13, peso: 700, largura: 90, ancora: 'fim' })}</g>`;
      etiquetas += texto(`${letra}${col + 1}`, { x: x + recuo, y: viga + 12.3, tam: 12.5, peso: 550, largura: 85, fill: cor.cinza });
      if (nivel === 0 && col === 1) etiquetas += num(2, 'depois') + num(3, 'antes', ' opacity="0"');
      else if (movel) etiquetas += num(3, 'depois') + num(2, 'antes', ' opacity="0"');
      else etiquetas += num(saldo);
    });
  });
  const montantes = [0, 1, 2, 3, 4].map((c) => `M${M + c * vao} 46V163`).join('');
  // Posição final da caixa: B4. A origem é A2, duas colunas à esquerda e um nível acima.
  const v = vaga(3, 2);
  const bx = v.dx;
  const by = niveis[1].viga + v.dy;
  const dx = -2 * vao;
  const dy = niveis[0].viga - niveis[1].viga;
  const registro = (str, classe, attrs = '') =>
    `<g class="${classe}"${attrs}>${texto(str, { ...miudo, x: W - M, y: 29, ancora: 'fim', fill: cor.menta })}</g>`;
  const mov = 'animation-timing-function:cubic-bezier(.5,0,.3,1)';
  return card(f, {
    nome: 'JC Stock Pro',
    situacao: 'Validado em laboratório',
    extra: registro('Transferência: A2 para B4', 'ida') + registro('Estorno: B4 para A2', 'volta', ' opacity="0"'),
    descricao: ['Controle de estoque por código de barras, com', 'saldo por endereço e histórico auditável.'],
    tecnologias: 'TypeScript, React, Fastify e PostgreSQL',
    resumo: 'Uma caixa é transferida do endereço A2 para o B4 da estante, os saldos mudam e o histórico registra. Depois, o estorno devolve a caixa.',
    css: `
      .caixa,.antes,.depois,.ida,.volta{animation:caixa ${T}s linear infinite}
      .caixa{transform-origin:${n(bx + cw / 2)}px ${n(by + ch / 2)}px}
      .antes{animation-name:antes}.depois{animation-name:depois}.ida{animation-name:ida}.volta{animation-name:volta}
      @keyframes caixa{0%,9%{transform:translate(${dx}px,${dy}px);${mov}}12%{transform:translate(${dx}px,${dy - 9}px) scale(1.18);${mov}}22%{transform:translate(0,-9px) scale(1.18);${mov}}25%,57%{transform:none;${mov}}60%{transform:translate(0,-9px) scale(1.18);${mov}}70%{transform:translate(${dx}px,${dy - 9}px) scale(1.18);${mov}}73%,100%{transform:translate(${dx}px,${dy}px)}}
      @keyframes depois{0%,24.9%{opacity:0}25%,72.9%{opacity:1}73%,100%{opacity:0}}
      @keyframes antes{0%,24.9%{opacity:1}25%,72.9%{opacity:0}73%,100%{opacity:1}}
      @keyframes ida{0%,25%{opacity:0}27%,56%{opacity:1}58%,100%{opacity:0}}
      @keyframes volta{0%,6%{opacity:1}8%,73%{opacity:0}75%,100%{opacity:1}}`,
    cena: `
      <path stroke="${cor.borda}" stroke-width="3" stroke-linecap="round" d="${montantes}"/>
      ${estante}${etiquetas}
      <g class="caixa">${caixa(bx, by, cor.menta, '#6fb487')}</g>`,
  });
}

// JC-AUTO: requisitos de uma vaga fictícia ligados às habilidades do perfil de exemplo (75 de 100).
function jcAuto(f) {
  const { W, M } = f;
  const T = 11;
  const linha = (i) => 58 + i * 27;
  const chH = 22;
  const vagas = ['SQL', 'Excel', 'Power BI', 'Organização'];
  const perfil = ['Excel', 'Atendimento', 'SQL', 'Organização'];
  const wChip = W < 400 ? 85 : 92;
  const vaoChips = W < 400 ? 46 : 58;
  const x1 = M;
  const x2 = x1 + wChip + vaoChips;
  const pares = [
    { de: 0, para: 2, t: 0.8 },
    { de: 1, para: 0, t: 2.3 },
    { de: 3, para: 3, t: 4.4 },
  ];
  const chip = (str, x, i, { classe = '', aceso = false, tracejado = false } = {}) => {
    const caixa = (fill, stroke, extra = '') =>
      `<rect x="${x + 0.75}" y="${linha(i) + 0.75}" width="${wChip - 1.5}" height="${chH - 1.5}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"${extra}/>`;
    const t = (fill) => texto(str, { x: x + wChip / 2, y: linha(i) + 15.7, tam: 13.5, peso: 580, largura: 88, ancora: 'meio', fill });
    return (
      caixa(cor.painel, tracejado ? cor.borda : cor.linha, tracejado ? ' stroke-dasharray="4 3.5"' : '') +
      t(tracejado ? cor.cinza : cor.papel) +
      (aceso ? `<g class="${classe}">${caixa(cor.menta, cor.menta)}${t(cor.tinta)}</g>` : '')
    );
  };
  const curva = ({ de, para }) => {
    const [ya, yb] = [linha(de) + chH / 2, linha(para) + chH / 2];
    return `M${x1 + wChip} ${ya}C${x1 + wChip + vaoChips / 2} ${ya} ${x2 - vaoChips / 2} ${yb} ${x2} ${yb}`;
  };
  const cxNota = (x2 + wChip + W - M) / 2 + 7;
  const nota = (v, classe, attrs = '') =>
    `<g class="${classe}"${attrs}>${texto(String(v), { x: cxNota, y: 120, tam: 52, peso: 760, esp: -0.05, ancora: 'meio', fill: cor.papel })}</g>`;
  const fim = [pct(T - 0.7, T), pct(T - 0.3, T)];
  const intervalo = (nome, a, b) => {
    const some = b === undefined ? `${fim[0]}{opacity:1}${fim[1]},100%{opacity:0}` : `${pct(b - 0.01, T)}{opacity:1}${pct(b, T)},100%{opacity:0}`;
    return `@keyframes ${nome}{0%,${pct(a - 0.01, T)}{opacity:0}${pct(a, T)},${some}}`;
  };
  const [ta, tb, tc] = pares.map((p) => p.t + 0.5);
  return card(f, {
    nome: 'JC-AUTO',
    situacao: 'Demonstração com dados fictícios',
    descricao: ['Busca vagas e compara os requisitos de', 'cada uma com as habilidades do perfil.'],
    tecnologias: 'React, n8n, Supabase e Firecrawl',
    resumo: 'Os requisitos de uma vaga fictícia são ligados às habilidades de um perfil de exemplo. Três dos quatro são atendidos: 75 de 100.',
    css: `
      ${pares
        .map(
          ({ t }, i) => `
      .c${i}{stroke-dasharray:1;animation:c${i} ${T}s linear infinite}
      .p${i}{animation:p${i} ${T}s linear infinite}
      @keyframes c${i}{0%,${pct(t, T)}{stroke-dashoffset:1;opacity:1;animation-timing-function:cubic-bezier(.4,0,.2,1)}${pct(t + 0.5, T)},${fim[0]}{stroke-dashoffset:0;opacity:1}${fim[1]},100%{stroke-dashoffset:0;opacity:0}}
      @keyframes p${i}{0%,${pct(t + 0.35, T)}{opacity:0}${pct(t + 0.6, T)},${fim[0]}{opacity:1}${fim[1]},100%{opacity:0}}`,
        )
        .join('')}
      .n0,.n1,.n2,.n3{animation:n0 ${T}s linear infinite}.n1{animation-name:n1}.n2{animation-name:n2}.n3{animation-name:n3}
      @keyframes n0{0%,${pct(ta - 0.01, T)}{opacity:1}${pct(ta, T)},${pct(T - 0.31, T)}{opacity:0}${fim[1]},100%{opacity:1}}
      ${intervalo('n1', ta, tb)}${intervalo('n2', tb, tc)}
      @keyframes n3{0%,${pct(tc - 0.01, T)}{opacity:0}${pct(tc, T)},${pct(T - 0.31, T)}{opacity:1}${fim[1]},100%{opacity:0}}`,
    cena: `
      ${texto('Vaga', { ...miudo, x: x1, y: 51 })}
      ${texto('Perfil', { ...miudo, x: x2, y: 51 })}
      ${texto('Compatibilidade', { ...miudo, x: cxNota, y: 51, ancora: 'meio' })}
      ${pares.map((p, i) => `<path class="c${i}" stroke="${cor.menta}" stroke-width="2" pathLength="1" d="${curva(p)}"/>`).join('')}
      ${vagas.map((v, i) => { const k = pares.findIndex((p) => p.de === i); return chip(v, x1, i, { aceso: k >= 0, classe: `p${k}`, tracejado: k < 0 }); }).join('')}
      ${perfil.map((v, i) => { const k = pares.findIndex((p) => p.para === i); return chip(v, x2, i, { aceso: k >= 0, classe: `p${k}` }); }).join('')}
      ${nota(0, 'n0', ' opacity="0"')}${nota(25, 'n1', ' opacity="0"')}${nota(50, 'n2', ' opacity="0"')}${nota(75, 'n3')}
      ${texto('de 100', { ...miudo, x: cxNota, y: 141, ancora: 'meio' })}`,
  });
}

// JC-Prospect AI: a empresa anda pelo funil e, na proposta, vira a prévia de um site.
function jcProspect(f) {
  const { W, M } = f;
  const T = 12;
  const cw = (W - 2 * M - 16) / 3;
  const fw = cw - 16; // largura das fichas e da prévia
  const col = [0, 1, 2].map((i) => M + i * (cw + 8));
  const topo = 60;
  const alt = 100;
  const ficha = (x, y, { fill = cor.linha, l1 = '#5b7a69', l2 = '#465f52' } = {}) =>
    `<rect x="${n(x)}" y="${y}" width="${n(fw)}" height="25" rx="5" fill="${fill}"/><path stroke-width="3.5" stroke-linecap="round" stroke="${l1}" d="M${n(x + 11)} ${y + 9.5}h44"/><path stroke-width="3.5" stroke-linecap="round" stroke="${l2}" d="M${n(x + 11)} ${y + 16.5}h28"/>`;
  const sx = col[2] + 8;
  const sy = topo + 8;
  const parte = (i, corpo) => `<g class="b${i}">${corpo}</g>`;
  const tempos = [5.7, 6.1, 6.5, 6.9];
  const mov = 'animation-timing-function:cubic-bezier(.5,0,.2,1)';
  return card(f, {
    nome: 'JC-Prospect AI',
    situacao: 'Em homologação interna',
    descricao: ['Pesquisa empresas, organiza o funil no CRM', 'e gera a prévia do site para a proposta.'],
    tecnologias: 'TypeScript, Next.js, Supabase e PostgreSQL',
    resumo: 'Uma empresa passa pelas colunas Pesquisa, CRM e Proposta. Na proposta, aparece a prévia de um site.',
    css: `
      .lead,.site{animation:lead ${T}s linear infinite}
      .site{animation-name:site;transform-origin:${n(sx)}px ${sy}px}
      @keyframes lead{0%{transform:translate(${n(col[0] - col[2])}px,0);opacity:0}3%,12%{transform:translate(${n(col[0] - col[2])}px,0);opacity:1;${mov}}18%,30%{transform:translate(${n(col[1] - col[2])}px,0);opacity:1;${mov}}36%,43%{transform:none;opacity:1}46%,100%{transform:none;opacity:0}}
      @keyframes site{0%,42%{opacity:0;transform:scaleY(.3);animation-timing-function:cubic-bezier(.2,.8,.2,1)}47%,94%{opacity:1;transform:none}97%,100%{opacity:0;transform:none}}
      ${tempos.map((t, i) => `.b${i}{animation:b${i} ${T}s linear infinite}@keyframes b${i}{0%,${pct(t, T)}{opacity:0;transform:translateY(5px);animation-timing-function:cubic-bezier(.2,.8,.2,1)}${pct(t + 0.45, T)},100%{opacity:1;transform:none}}`).join('')}`,
    cena: `
      ${['Pesquisa', 'CRM', 'Proposta'].map((r, i) => texto(r, { ...miudo, x: col[i] + 1, y: 52 })).join('')}
      ${col.map((x) => `<rect x="${n(x + 0.5)}" y="${topo + 0.5}" width="${n(cw - 1)}" height="${alt - 1}" rx="9.5" fill="${cor.painel}" stroke="${cor.linha}"/>`).join('')}
      ${ficha(col[0] + 8, topo + 37)}${ficha(col[0] + 8, topo + 66)}${ficha(col[1] + 8, topo + 37)}
      <g class="site">
        <g transform="translate(${n(sx)} ${sy})">
          <rect width="${n(fw)}" height="84" rx="5" fill="${cor.papel}"/>
          <path fill="#d5e4da" d="M0 5a5 5 0 0 1 5-5h${n(fw - 10)}a5 5 0 0 1 5 5v7h${n(-fw)}z"/>
          <path stroke="${cor.borda}" stroke-width="3.6" stroke-linecap="round" d="M8 6h0M14 6h0M20 6h0"/>
          ${parte(0, `<path stroke="${cor.tinta}" stroke-width="5" stroke-linecap="round" d="M11 25h${n(fw * 0.32)}M11 34h${n(fw * 0.23)}"/>`)}
          ${parte(1, `<rect x="8.5" y="43" width="26" height="9" rx="4.5" fill="#2f8f5b"/>`)}
          ${parte(2, `<g transform="translate(${n(fw - 41)} 19)"><rect width="33" height="33" rx="4" fill="${cor.menta}"/><path fill="#2f8f5b" d="M0 26l9-9 7 6 6-5 11 10v1a4 4 0 0 1-4 4h-25a4 4 0 0 1-4-4z"/></g>`)}
          ${parte(3, [0, 1, 2].map((i) => `<rect x="${n(8 + (i * (fw - 11)) / 3)}" y="60" width="${n((fw - 26) / 3)}" height="16" rx="3" fill="#d5e4da"/>`).join(''))}
        </g>
      </g>
      <g class="lead" opacity="0">${ficha(sx, sy, { fill: cor.menta, l1: cor.tinta, l2: '#4d7d60' })}</g>`,
  });
}

const cenas = {
  'sondev-commerce': sondevCommerce,
  'jc-stock-pro': jcStockPro,
  'jc-auto': jcAuto,
  'jc-prospect-ai': jcProspect,
};

export const projetos = Object.fromEntries(
  Object.entries(cenas).flatMap(([nome, cena]) => [
    [`projeto-${nome}.svg`, cena(formatos.largo)],
    [`projeto-${nome}-celular.svg`, cena(formatos.estreito)],
  ]),
);
