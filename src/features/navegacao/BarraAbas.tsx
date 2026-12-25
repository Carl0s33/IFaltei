import { Pressable, View, Text, StyleSheet } from 'react-native';
import { router, usePathname } from 'expo-router';
import { Icone } from '@/ui/Icone';
import { tipo, fontes } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
const abas = [
  ['/inicio', 'Início', 'inicio', 'inicio'],
  ['/materias', 'Matérias', 'materias', 'materiasAtiva'],
  ['/agenda', 'Agenda', 'agenda', 'agendaAtiva'],
  ['/perfil', 'Perfil', 'perfil', 'perfilAtivo'],
] as const;
export function BarraAbas() {
  const caminho = usePathname();
  const { cores } = useTema();
  return (
    <View style={[styles.barra, { borderColor: cores.divisor }]}>
      {abas.map(([rota, titulo, icone, selecionado]) => {
        const ativa = caminho === rota;
        const cor = ativa ? cores.ativo : cores.secundario;
        return (
          <Pressable
            key={rota}
            accessibilityRole="tab"
            accessibilityState={{ selected: ativa }}
            style={styles.aba}
            onPress={() => router.replace(rota)}
          >
            {ativa && <View style={[styles.marcador, { backgroundColor: cor }]} />}
            <Icone nome={ativa ? selecionado : icone} cor={cor} />
            <Text
              style={[
                tipo.legenda,
                { color: cor, fontFamily: ativa ? fontes.negrito : fontes.media },
              ]}
            >
              {titulo}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  barra: { flexDirection: 'row', borderTopWidth: 1 },
  aba: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    gap: 2,
    paddingTop: 8,
    paddingBottom: 6,
  },
  marcador: { position: 'absolute', top: 0, height: 4, width: 32, borderRadius: 4 },
});
