import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { obterSemana, deslocar, obterMes, mudarMes } from './calendario.ts';
test('a semana começa no domingo e cruza a virada do ano', () => {
  const semana = obterSemana('2027-01-01');
  assert.equal(semana[0], '2026-12-27');
  assert.equal(semana[6], '2027-01-02');
});
test('avanço em ano bissexto', () => assert.equal(deslocar('2028-02-28', 1), '2028-02-29'));
test('mês completo inclui dia bissexto e semanas inteiras', () => {
  const grade = obterMes('2028-02-13');
  assert.equal(grade.flat().filter((d) => d.startsWith('2028-02')).length, 29);
  assert.ok(grade.every((s) => s.length === 7));
  assert.equal(obterMes('2026-08-31').length, 6);
  assert.equal(obterMes('2026-02-01').length, 4);
});
test('navegar entre meses não pula fevereiro nem perde a virada do ano', () => {
  assert.equal(mudarMes('2026-01-31', 1), '2026-02-01');
  assert.equal(mudarMes('2026-01-01', -1), '2025-12-01');
  assert.equal(mudarMes('2026-12-25', 1), '2027-01-01');
});
