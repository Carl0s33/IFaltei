import { espaco, raio, tipo } from '@/theme/design-system';
import { Cartao } from '@/ui/Cartao';
import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { nomeMes, type Atividade } from './calendario';
export function CardAtividade({ item, abrir }: { item: Atividade; abrir: () => void }) {
  const { cores } = useTema();
  const cor = item.tipo === 'Prova' ? cores.bg : cores.surfaceOverlay;
  const texto = { color: item.tipo === 'Prova' ? cores.textPrimary : cores.accent };
  const legenda = [tipo.legenda, { color: cores.textSecondary }];
  return (
    <Cartao aoPressionar={abrir} style={styles.card}>
      <View style={[styles.data, { backgroundColor: cor }]}>
        <Text style={[tipo.subtitulo, texto]}>{Number(item.data.slice(-2))}</Text>
        <Text style={[styles.mes, texto]}>{nomeMes(item.data).slice(0, 3).toLowerCase()}</Text>
      </View>
      <View style={styles.descricao}>
        <Text style={[tipo.tituloCartao, { color: cores.textPrimary }, item.feita && styles.feita]}>
          {item.titulo}
        </Text>
        <Text style={legenda}>{[item.tipo, item.hora].filter(Boolean).join(' · ')}</Text>
        <Text style={legenda}>{item.materia}</Text>
      </View>
      <Icone nome="detalhe" tamanho={18} cor={cores.textSecondary} />
    </Cartao>
  );
}
const styles = StyleSheet.create({
  card: { ...base.linha, gap: espaco.md, minHeight: 92, padding: espaco.md },
  data: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.sm,
  },
  mes: { ...tipo.rotulo, fontSize: 12, lineHeight: 16 },
  descricao: { flex: 1, gap: espaco.xs },
  feita: { textDecorationLine: 'line-through' },
});
