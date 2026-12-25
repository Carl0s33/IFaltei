import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { claro, escuro } from './cores';
type Tema = { cores: typeof escuro; modoPreto: boolean; alternarTema: () => void };
const Contexto = createContext<Tema | null>(null);
export function ProvedorTema({ children }: PropsWithChildren) {
  const [modoPreto, definirModo] = useState(true);
  return (
    <Contexto.Provider
      value={{
        modoPreto,
        cores: modoPreto ? escuro : claro,
        alternarTema: () => definirModo((anterior) => !anterior),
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
