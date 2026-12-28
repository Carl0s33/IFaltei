import { useTema } from '@/theme/TemaContext';
import { Icone } from './Icone';
import { AcaoCircular } from './AcaoCircular';
import { Entrada } from './Entrada';
export function AlternarTema() {
  const { modoPreto, alternarTema, paleta } = useTema();
  if (paleta === 'contraste') return null;
  return (
    <AcaoCircular
      rotulo={modoPreto ? 'Ativar modo claro' : 'Ativar modo escuro'}
      acionar={alternarTema}
    >
      <Entrada key={String(modoPreto)}>
        <Icone nome={modoPreto ? 'sol' : 'lua'} />
      </Entrada>
    </AcaoCircular>
  );
}
