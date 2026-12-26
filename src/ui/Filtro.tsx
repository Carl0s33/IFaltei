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
          backgroundColor: ativo ? cores.fundoSeguro : cores.superficie,
          borderColor: ativo ? cores.ativo : cores.linha,
        },
      ]}
    >
      <Text style={[tipo.rotulo, { color: ativo ? cores.ativo : cores.secundario }]}>{texto}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  filtro: {
    minHeight: 44,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redondo: { borderRadius: raio.total },
  compacto: { paddingHorizontal: 7 },
});
