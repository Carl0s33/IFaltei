import { Pressable, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { nomeMes, type Atividade } from './calendario';
export function CardAtividade({ item, abrir }: { item: Atividade; abrir: () => void }) {
  const { cores } = useTema();
  const cor = item.tipo === 'Prova' ? cores.texto : cores.ciano;
  const texto = { color: item.tipo === 'Prova' ? cores.fundo : cores.sobreCiano };
  const legenda = [tipo.legenda, { color: cores.secundario }];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={abrir}
      style={[styles.card, { backgroundColor: cores.superficie, borderColor: cores.linha }]}
    >
      <View style={[styles.data, { backgroundColor: cor }]}>
        <Text style={[tipo.subtitulo, texto]}>{Number(item.data.slice(-2))}</Text>
        <Text style={[styles.mes, texto]}>{nomeMes(item.data).slice(0, 3).toLowerCase()}</Text>
      </View>
      <View style={styles.descricao}>
        <Text style={[tipo.forte, { color: cores.texto }, item.feita && styles.feita]}>
          {item.titulo}
        </Text>
        <Text style={legenda}>{[item.tipo, item.hora].filter(Boolean).join(' · ')}</Text>
        <Text style={legenda}>{item.materia}</Text>
      </View>
      <Icone nome="detalhe" tamanho={18} cor={cores.secundario} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { ...base.linha, gap: 12, minHeight: 92, padding: 12, borderRadius: 8, borderWidth: 1 },
  data: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  mes: { ...tipo.rotulo, fontSize: 12, lineHeight: 16 },
  descricao: { flex: 1, gap: 2 },
  feita: { textDecorationLine: 'line-through' },
});
