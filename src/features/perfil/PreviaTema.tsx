import { Animated, Pressable, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { coresDaPaleta, nomes, raio, tipo, espaco, type Paleta } from '@/theme/design-system';
import { useTransicao, useToque } from '@/ui/movimento';
import { base } from '@/ui/estilos';
export function PreviaTema({ id }: { id: Paleta }) {
  const { escura, paleta, selecionar, cores } = useTema();
  const c = coresDaPaleta(id, escura);
  const ativo = id === paleta;
  const valor = useTransicao(ativo ? 1 : 0, 200);
  const { eventos, estilo } = useToque();
  return (
    <Animated.View style={[styles.item, estilo]}>
      <Pressable
        {...eventos}
        accessibilityRole="radio"
        aria-checked={ativo}
        accessibilityLabel={nomes[id]}
        onPress={() => selecionar(id)}
        style={[
          styles.moldura,
          {
            borderColor: ativo ? cores.accent : cores.borderStrong,
            backgroundColor: cores.surfaceElevated,
          },
        ]}
      >
        <View
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          aria-hidden
          style={[styles.tela, { backgroundColor: c.bg }]}
        >
          <View style={base.entre}>
            <View style={styles.barras}>
              {[14, 10, 6].map((height) => (
                <View key={height} style={[styles.barra, { height, backgroundColor: c.accent }]} />
              ))}
            </View>
            <View style={[styles.avatar, { backgroundColor: c.accent }]} />
          </View>
          <View
            style={[styles.cartao, { backgroundColor: c.surface, borderColor: c.borderSubtle }]}
          >
            <View style={base.entre}>
              <View style={[styles.linha, { backgroundColor: c.textPrimary }]} />
              <View style={[styles.selo, { backgroundColor: c.success }]} />
            </View>
            <View style={styles.barras}>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <View
                  key={i}
                  style={[styles.bloco, { backgroundColor: i < 4 ? c.accent : c.track }]}
                />
              ))}
            </View>
          </View>
        </View>
        <View style={styles.legenda}>
          <Text style={[tipo.detalhe, base.tela, { color: cores.textPrimary }]}>{nomes[id]}</Text>
          <View style={[styles.anel, { borderColor: ativo ? cores.accent : cores.borderStrong }]}>
            <Animated.View
              style={[
                styles.check,
                { backgroundColor: cores.accent, opacity: valor, transform: [{ scale: valor }] },
              ]}
            >
              <Text style={[tipo.rotulo, { color: cores.accentContrast }]}>✓</Text>
            </Animated.View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  item: { flexGrow: 1, flexBasis: '45%', minWidth: 104 },
  moldura: { flex: 1, padding: espaco.sm, gap: espaco.sm, borderRadius: raio.md, borderWidth: 1.5 },
  tela: { padding: espaco.sm, borderRadius: raio.sm, gap: espaco.sm },
  barras: { flexDirection: 'row', alignItems: 'flex-end', gap: espaco.xs / 2 },
  barra: { width: 4, borderRadius: raio.full },
  avatar: { width: 12, height: 12, borderRadius: raio.full },
  cartao: { padding: espaco.sm, gap: espaco.sm, borderRadius: raio.sm, borderWidth: 1 },
  linha: { width: '54%', height: 5, borderRadius: raio.full },
  selo: { height: 6, width: 14, borderRadius: raio.full },
  bloco: { flex: 1, height: 5, borderRadius: raio.full },
  legenda: { ...base.linha, gap: espaco.xs, flex: 1 },
  anel: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: raio.full,
  },
  check: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: raio.full,
  },
});
