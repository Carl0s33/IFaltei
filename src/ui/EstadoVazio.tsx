import { View, Text, StyleSheet } from 'react-native';
import { Icone, type NomeIcone } from './Icone';
import { useTema } from '@/theme/TemaContext';
import { espaco, raio, tipo } from '@/theme/design-system';
export function EstadoVazio({
  icone,
  titulo,
  detalhe,
}: {
  icone: NomeIcone;
  titulo: string;
  detalhe: string;
}) {
  const { cores } = useTema();
  return (
    <View style={styles.bloco}>
      <View style={[styles.icone, { backgroundColor: cores.surfaceOverlay }]}>
        <Icone nome={icone} tamanho={26} cor={cores.accent} />
      </View>
      <Text style={[tipo.forte, styles.texto, { color: cores.textPrimary }]}>{titulo}</Text>
      <Text style={[tipo.legenda, styles.texto, { color: cores.textSecondary }]}>{detalhe}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  bloco: { alignItems: 'center', padding: espaco.xl, gap: espaco.sm },
  icone: { padding: espaco.lg, borderRadius: raio.lg },
  texto: { textAlign: 'center' },
});
