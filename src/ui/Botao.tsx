import { Pressable, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { raio, espaco } from '@/theme/tokens';
import { Icone, type NomeIcone } from './Icone';
type Props = { texto: string; aoPressionar: () => void; icone?: NomeIcone; redondo?: boolean };
export function Botao({ texto, aoPressionar, icone, redondo }: Props) {
  const { cores } = useTema();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={aoPressionar}
      style={({ pressed }) => [
        styles.botao,
        { backgroundColor: cores.primaria, opacity: pressed ? 0.75 : 1 },
        redondo && styles.redondo,
      ]}
    >
      {icone && <Icone nome={icone} tamanho={18} cor={cores.sobrePrimaria} />}
      <Text style={[tipo.forte, { color: cores.sobrePrimaria }]}>{texto}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.pequeno,
    borderRadius: raio.pequeno,
    minHeight: 48,
    padding: 12,
  },
  redondo: { minHeight: 56, borderRadius: raio.total },
});
