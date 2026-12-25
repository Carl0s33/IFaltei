import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { obterSemana, deslocar } from './calendario.ts';
test('a semana começa no domingo e cruza a virada do ano', () => {
  const semana = obterSemana('2027-01-01');
  assert.equal(semana[0], '2026-12-27');
  assert.equal(semana[6], '2027-01-02');
});
test('avanço em ano bissexto', () => assert.equal(deslocar('2028-02-28', 1), '2028-02-29'));
