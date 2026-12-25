import { Pressable } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { Icone } from './Icone';
import { base } from './estilos';
export function AlternarTema() {
  const { modoPreto, alternarTema } = useTema();
  return (
    <Pressable
      style={base.acao}
      accessibilityRole="button"
      accessibilityLabel={modoPreto ? 'Ativar modo claro' : 'Ativar modo preto'}
      onPress={alternarTema}
    >
      <Icone nome={modoPreto ? 'sol' : 'lua'} />
    </Pressable>
  );
}
