import { StyleSheet, Text, View } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo, espaco } from '@/theme/design-system';
import { Skeleton } from '@/ui/Skeleton';
import { Cartao } from '@/ui/Cartao';
import { base } from '@/ui/estilos';
export function CarregandoDados() {
  const { cores } = useTema();
  return (
    <View style={[base.conteudo, base.bloco]} accessibilityState={{ busy: true }}>
      <Text accessibilityLiveRegion="polite" style={[tipo.subtitulo, { color: cores.textPrimary }]}>
        Carregando seu período…
      </Text>
      {[1, 2].map((key) => (
        <Cartao key={key} style={styles.card}>
          <Skeleton style={styles.titulo} />
          <Skeleton style={styles.numero} />
          <Skeleton />
          <Skeleton style={styles.rodape} />
        </Cartao>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: espaco.lg, gap: espaco.lg },
  titulo: { width: '65%' },
  numero: { width: '25%', height: 32 },
  rodape: { width: '76%' },
});
