import { Pressable, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { raio } from '@/theme/tokens';
type Props = { texto: string; ativo: boolean; selecionar: () => void; redondo?: boolean };
export function Filtro({ texto, ativo, selecionar, redondo }: Props) {
  const { cores } = useTema();
  const { width } = useWindowDimensions();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      onPress={selecionar}
      style={[
        styles.filtro,
        redondo && styles.redondo,
        width < 390 && styles.compacto,
        {
          backgroundColor: ativo ? cores.verde : cores.fundo,
          borderColor: ativo ? cores.verde : redondo ? cores.linha : cores.ciano,
        },
      ]}
    >
      <Text
        style={[
          tipo.rotulo,
          { color: ativo ? cores.sobreVerde : redondo ? cores.texto : cores.ciano },
        ]}
      >
        {texto}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  filtro: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderRadius: raio.pequeno,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redondo: { borderRadius: raio.total },
  compacto: { paddingHorizontal: 9 },
});
