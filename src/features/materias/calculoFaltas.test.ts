import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { calcularFaltas } from './calculoFaltas.ts';
for (const [registradas, situacao, restantes] of [
  [10, 'Seguro', 10],
  [11, 'Atenção', 9],
  [16, 'Atenção', 4],
  [17, 'Limite', 3],
  [21, 'Limite', 0],
] as const) {
  test(registradas + ' faltas em 20', () =>
    assert.deepEqual(calcularFaltas({ registradas, limite: 20 }), { situacao, restantes }),
  );
}
