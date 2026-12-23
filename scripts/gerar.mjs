// Gera os SVGs de ../assets. Para mudar um texto: edite o arquivo da seção e rode
//   npm install && npm run gerar
import { mkdirSync, writeFileSync } from 'node:fs';
import { botao } from './botao.mjs';
import { fluxo } from './fluxo.mjs';
import { hero } from './hero.mjs';
import { projetos } from './projetos.mjs';

const destino = new URL('../assets/', import.meta.url);
mkdirSync(destino, { recursive: true });

const arquivos = {
  'hero.svg': hero('largo'),
  'hero-celular.svg': hero('estreito'),
  'botao-portfolio.svg': botao('Abrir portfólio'),
  ...projetos,
  'fluxo.svg': fluxo('largo'),
  'fluxo-celular.svg': fluxo('estreito'),
};

for (const [nome, conteudo] of Object.entries(arquivos)) {
  writeFileSync(new URL(nome, destino), conteudo);
  console.log(nome.padEnd(34), `${(conteudo.length / 1024).toFixed(1)} KB`);
}
