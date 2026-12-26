import { Pressable } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { Icone } from './Icone';
import { base } from './estilos';
export function AlternarTema() {
  const { modoPreto, alternarTema, paleta } = useTema();
  if (paleta === 'contraste') return null;
  return (
    <Pressable
      style={base.acao}
      accessibilityRole="button"
      accessibilityLabel={modoPreto ? 'Ativar modo claro' : 'Ativar modo escuro'}
      onPress={alternarTema}
    >
      <Icone nome={modoPreto ? 'sol' : 'lua'} />
    </Pressable>
  );
}
