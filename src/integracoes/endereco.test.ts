import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { resolverEndereco } from './endereco.ts';

test('usa o backend Azure quando não há URL configurada', () => {
  assert.equal(
    resolverEndereco(),
    'https://ifaltei-backend-dwd7bfaxakhrhxhr.mexicocentral-01.azurewebsites.net',
  );
  assert.equal(
    resolverEndereco(''),
    'https://ifaltei-backend-dwd7bfaxakhrhxhr.mexicocentral-01.azurewebsites.net',
  );
});

test('a configuração explícita da API tem prioridade', () => {
  assert.equal(resolverEndereco('https://api.example.org/'), 'https://api.example.org');
});
