import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { configuracaoMovel } from './configuracaoMovel.ts';

test('prepara o acesso nativo com os dados públicos mesmo sem resposta da API', () => {
  const config = configuracaoMovel('https://api.example.org', 'cliente-teste');
  assert.deepEqual(config, {
    clientId: 'cliente-teste',
    retornoMovel: 'https://api.example.org/auth/retorno',
    aplicativo: 'ifaltei://login',
    escopos: '',
  });
});

test('sem o identificador público o app mantém a consulta de configuração', () => {
  assert.equal(configuracaoMovel('https://api.example.org', ' '), null);
});
