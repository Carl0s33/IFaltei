import { AccessibilityInfo } from 'react-native';
import { elevacao, coresDaPaleta, opcoes, type Paleta } from '@/theme/design-system';
import { createContext, useContext, useState, useEffect, type PropsWithChildren } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
const chave = 'ifaltei.aparencia';
const padrao = { paleta: 'ifaltei' as Paleta, escura: true };
type Tema = {
  reduzir: boolean;
  sombra: ReturnType<typeof elevacao>;
  cores: ReturnType<typeof coresDaPaleta>;
  modoPreto: boolean;
  escura: boolean;
  paleta: Paleta;
  selecionar: (p: Paleta) => void;
  alternarTema: () => void;
  restaurar: () => void;
};
const Contexto = createContext<Tema | null>(null);
export function ProvedorTema({ children }: PropsWithChildren) {
  const [preferencia, definir] = useState(padrao);
  const [reduzir, reduzirMovimento] = useState(false);
  useEffect(() => {
    let montado = true;
    const ouvir = AccessibilityInfo.addEventListener('reduceMotionChanged', reduzirMovimento);
    AccessibilityInfo.isReduceMotionEnabled()
      .then((valor) => {
        if (montado) reduzirMovimento(valor);
      })
      .catch(() => undefined);
    return () => {
      montado = false;
      ouvir.remove();
    };
  }, []);
  const [pronto, iniciar] = useState(false);
  useEffect(() => {
    let ativo = true;
    AsyncStorage.getItem(chave)
      .then((valor) => {
        if (!valor || !ativo) return;
        const dados = JSON.parse(valor);
        if (opcoes.includes(dados?.paleta) && typeof dados.escura === 'boolean') definir(dados);
      })
      .catch(() => undefined)
      .finally(() => {
        if (ativo) iniciar(true);
      });
    return () => {
      ativo = false;
    };
  }, []);
  function salvar(nova: typeof padrao) {
    definir(nova);
    void AsyncStorage.setItem(chave, JSON.stringify(nova)).catch(() => undefined);
  }
  if (!pronto) return null;
  const { paleta, escura } = preferencia;
  const modoPreto = paleta === 'contraste' || escura;
  return (
    <Contexto.Provider
      value={{
        modoPreto,
        reduzir,
        paleta,
        escura,
        cores: coresDaPaleta(paleta, escura),
        sombra: elevacao(modoPreto, paleta === 'contraste'),
        selecionar: (p) => salvar({ ...preferencia, paleta: p }),
        restaurar: () => salvar(padrao),
        alternarTema: () => salvar({ ...preferencia, escura: !escura }),
      }}
    >
      {children}
    </Contexto.Provider>
  );
}
export function useTema() {
  const tema = useContext(Contexto);
  if (!tema) throw new Error('ProvedorTema ausente');
  return tema;
}
