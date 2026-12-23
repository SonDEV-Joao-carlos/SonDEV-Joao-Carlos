// Botão do portfólio, no mesmo estilo do botão principal do site.
import { cor, medir, n, svg, texto } from './base.mjs';

export function botao(rotulo) {
  const estilo = { tam: 16.5, peso: 680, esp: -0.012 };
  const h = 48;
  const w = Math.ceil(medir(rotulo, estilo) + 66);
  return svg({
    w,
    h,
    titulo: rotulo,
    descricao: 'Botão',
    css: `
      .seta{animation:seta 5s cubic-bezier(.3,0,.2,1) infinite}
      @keyframes seta{0%,72%,100%{transform:none}84%{transform:translate(2.5px,-2.5px)}}`,
    corpo: `
      <rect width="${w}" height="${h}" rx="9" fill="${cor.menta}"/>
      ${texto(rotulo, { ...estilo, x: 20, y: 30, fill: cor.tinta })}
      <path class="seta" stroke="${cor.tinta}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M${n(w - 32)} 29l10-10m-8 0h8v8"/>`,
  });
}
