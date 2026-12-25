import { Slot, router, usePathname } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Cabecalho } from '@/ui/Cabecalho';
import { useTema } from '@/theme/TemaContext';
import { estudante } from '@/mocks/estudante';
import { useAgenda } from '../agenda/AgendaContext';
import { BarraAbas } from './BarraAbas';
export function Navegacao() {
  const { cores } = useTema();
  const caminho = usePathname();
  const { atividades, lembretes } = useAgenda();
  return (
    <View style={[styles.tela, { backgroundColor: cores.fundo }]}>
      <Cabecalho
        iniciais={estudante.iniciais}
        perfilAtivo={caminho === '/perfil'}
        abrirPerfil={() => router.replace('/perfil')}
        abrirAgenda={() => router.replace('/agenda')}
        pendente={lembretes && atividades.some((item) => !item.feita)}
      />
      <Slot />
      <BarraAbas />
    </View>
  );
}
const styles = StyleSheet.create({
  tela: { flex: 1, width: '100%', maxWidth: 608, alignSelf: 'center' },
});
