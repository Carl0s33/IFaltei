import { Platform } from 'react-native';
import type { Materia } from '@/features/materias/materias.types';
import type { Atividade } from '@/features/agenda/calendario';
import { resolverEndereco } from './endereco';

const endereco = resolverEndereco(process.env.EXPO_PUBLIC_API_URL);
export type Estudante = {
  matricula: string;
  nome: string;
  iniciais: string;
  foto?: string | null;
  curso: string;
  campus: string;
  periodo: string;
};
export type Configuracao = {
  clientId: string;
  retorno?: string;
  retornoMovel?: string;
  aplicativo?: string;
  escopos: string;
};

export class ErroApi extends Error {
  constructor(
    public status: number,
    mensagem: string,
  ) {
    super(mensagem);
  }
}

async function solicitar<T>(
  rota: string,
  token?: string,
  metodo = 'GET',
  dados?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const resposta = await fetch(endereco + rota, {
    signal,
    method: metodo,
    headers: {
      ...(token && { Authorization: 'Bearer ' + token }),
      ...(dados !== undefined && { 'Content-Type': 'application/json' }),
    },
    body: dados ? JSON.stringify(dados) : undefined,
  }).catch(() => {
    throw new ErroApi(
      0,
      __DEV__
        ? `Não foi possível conectar a ${endereco}. Confira a rede e o backend.`
        : 'Não foi possível conectar ao servidor.',
    );
  });
  if (!resposta.ok) {
    if ([502, 503, 504].includes(resposta.status)) {
      throw new ErroApi(
        resposta.status,
        'Servidor indisponível no momento. Tente novamente em instantes.',
      );
    }
    const erro = await resposta.json().catch(() => null);
    throw new ErroApi(
      resposta.status,
      erro?.detail ??
        (resposta.status === 401
          ? 'Sessão expirada. Entre novamente.'
          : 'Não foi possível concluir a solicitação.'),
    );
  }
  if (resposta.status === 204) return undefined as T;
  return resposta.json();
}

export const api = {
  endereco,
  configuracao: (signal: AbortSignal) =>
    solicitar<Configuracao>('/auth/config', undefined, 'GET', undefined, signal),
  login: (codigo: string, verificador: string) =>
    solicitar<{ token: string }>('/auth/login', undefined, 'POST', {
      codigo,
      verificador,
      movel: Platform.OS !== 'web',
    }),
  sair: (token: string) => solicitar<void>('/auth/logout', token, 'POST'),
  perfil: (token: string) => solicitar<Estudante>('/perfil', token),
  materias: (token: string) => solicitar<Materia[]>('/materias', token),
  atividades: (token: string) => solicitar<Atividade[]>('/atividades', token),
  salvar: (token: string, { id, ...dados }: Atividade) =>
    solicitar<Atividade>(
      id ? '/atividades/' + id : '/atividades',
      token,
      id ? 'PUT' : 'POST',
      dados,
    ),
  excluir: (token: string, id: string) => solicitar<void>('/atividades/' + id, token, 'DELETE'),
};
