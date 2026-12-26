import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { comPrazo } from './comPrazo.ts';

test('interrompe a preparação mesmo se a conexão não responder', async () => {
  const controle = new AbortController();
  const pendente = new Promise<never>(() => {});
  await assert.rejects(comPrazo(pendente, 10, controle), /Tempo de espera/);
  assert.equal(controle.signal.aborted, true);
});

test('permite nova tentativa após falha sem perder a resposta', async () => {
  const falha = Promise.reject(new Error('Servidor indisponível'));
  await assert.rejects(comPrazo(falha, 100, new AbortController()), /Servidor indisponível/);
  assert.equal(await comPrazo(Promise.resolve('ok'), 100, new AbortController()), 'ok');
});
