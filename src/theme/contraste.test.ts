import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { coresDaPaleta, estados, opcoes } from './design-system.ts';

function canais(cor: string) {
  return [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
}
function compor(cor: string, base: string) {
  const alpha = cor.length === 9 ? parseInt(cor.slice(7), 16) / 255 : 1;
  const fundo = canais(base);
  return (
    '#' +
    canais(cor)
      .map((c, i) =>
        Math.round(c * alpha + fundo[i] * (1 - alpha))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}
function luz(cor: string) {
  const [r, g, b] = canais(cor)
    .map((c) => c / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
for (const p of opcoes)
  for (const escuro of p === 'contraste' ? [true] : [false, true]) {
    test(p + (escuro ? ' escuro' : ' claro'), () => {
      const c = coresDaPaleta(p, escuro);
      function verificar(frente: string, fundo: string, min = p === 'contraste' ? 7 : 4.5) {
        const a = luz(frente),
          b = luz(fundo);
        const razao = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        assert.ok(
          razao >= min,
          frente + ' sobre ' + fundo + ' = ' + razao.toFixed(2) + ' < ' + min,
        );
      }
      for (const base of [c.bg, c.surface, c.surfaceElevated]) {
        for (const cor of [c.textPrimary, c.textSecondary, c.textTertiary, c.accent, c.danger])
          verificar(cor, base);
        verificar(c.borderStrong, base, 3);
        verificar(c.accent, compor(c.surfaceOverlay, base));
        verificar(c.textPrimary, compor(c.surfaceOverlay, base));
      }
      for (const estado of Object.values(estados)) {
        verificar(c[estado.cor], compor(c[estado.fundo], c.surface));
        verificar(c[estado.cor], compor(c.track, c.surface), 3);
        verificar(compor(c.sheen, c[estado.cor]), compor(c.track, c.surface), 3);
      }
      verificar(c.accentContrast, c.accent);
      verificar(c.accentContrast, compor(c.pressOverlay, c.accent));
      verificar(c.bg, compor(c.pressOverlay, c.danger));
      verificar(c.bg, c.danger);
      for (const fundo of [c.bg, c.surface, c.surfaceElevated]) {
        const barra = compor(c.glass, escuro ? '#FFFFFF' : '#000000');
        verificar(c.accent, barra);
        verificar(c.textPrimary, barra);
        verificar(c.accent, compor(c.surfaceOverlay, barra));
        verificar(c.textSecondary, barra);
        verificar(c.accent, compor(c.tint, fundo));
      }
    });
  }
