import { useState } from 'react';
import { Animated, Pressable, View, Text, StyleSheet } from 'react-native';
import { router, usePathname } from 'expo-router';
import { Icone } from '@/ui/Icone';
import { tipo, medidas, raio, espaco } from '@/theme/design-system';
import { useTema } from '@/theme/TemaContext';
import { Vidro } from '@/ui/Vidro';
import { useToque, useTransicao } from '@/ui/movimento';
const abas = [
  ['/inicio', 'Início', 'inicio', 'inicio'],
  ['/materias', 'Matérias', 'materias', 'materiasAtiva'],
  ['/agenda', 'Agenda', 'agenda', 'agendaAtiva'],
  ['/perfil', 'Perfil', 'perfil', 'perfilAtivo'],
] as const;
function Aba({ aba, ativa }: { aba: (typeof abas)[number]; ativa: boolean }) {
  const [rota, titulo, icone, selecionado] = aba;
  const { cores } = useTema();
  const { eventos, estilo, sobre } = useToque(true);
  const cor = ativa || sobre ? cores.accent : cores.textSecondary;
  const visivel = useTransicao(ativa ? 1 : 0);
  return (
    <Pressable
      {...eventos}
      accessibilityRole="tab"
      aria-selected={ativa}
      onPress={() => {
        if (!ativa) router.replace(rota);
      }}
      style={styles.aba}
    >
      <Animated.View style={[styles.alvo, estilo]}>
        <View>
          <Animated.View style={{ opacity: Animated.subtract(1, visivel) }}>
            <Icone nome={icone} tamanho={22} cor={cores.textSecondary} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: visivel }]}>
            <Icone nome={selecionado} tamanho={22} cor={cores.accent} />
          </Animated.View>
        </View>
        <Text style={[tipo.micro, { color: cor }]}>{titulo}</Text>
      </Animated.View>
    </Pressable>
  );
}
export function BarraAbas() {
  const caminho = usePathname();
  const { cores } = useTema();
  const [largura, medir] = useState(0);
  const posicao = useTransicao(
    Math.max(
      0,
      abas.findIndex(([rota]) => rota === caminho),
    ),
    240,
  );
  const coluna = largura / abas.length;
  return (
    <View
      accessibilityRole="tablist"
      onLayout={(e) => medir(e.nativeEvent.layout.width)}
      style={[styles.barra, { borderColor: cores.borderSubtle }]}
    >
      <Vidro />
      {largura > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.indicador,
            {
              width: coluna * 0.46,
              left: coluna * 0.27,
              backgroundColor: cores.accent,
              transform: [{ translateX: Animated.multiply(posicao, coluna) }],
            },
          ]}
        />
      )}
      {abas.map((aba) => (
        <Aba key={aba[0]} aba={aba} ativa={caminho === aba[0]} />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  barra: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: medidas.abas,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
  aba: { flex: 1, justifyContent: 'center' },
  alvo: { alignItems: 'center', gap: espaco.xs },
  indicador: { position: 'absolute', height: 3, top: 0, borderRadius: raio.full },
});
