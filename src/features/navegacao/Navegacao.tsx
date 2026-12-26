import { Slot, router, usePathname } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Cabecalho } from '@/ui/Cabecalho';
import { useTema } from '@/theme/TemaContext';
import { useSessao } from '@/features/autenticacao/AuthContext';
import { useAgenda, ProvedorAgenda } from '../agenda/AgendaContext';
import { BarraAbas } from './BarraAbas';
export function Navegacao() {
  return (
    <ProvedorAgenda>
      <ConteudoAbas />
    </ProvedorAgenda>
  );
}
function ConteudoAbas() {
  const { cores } = useTema();
  const caminho = usePathname();
  const { estudante } = useSessao();
  const { atividades, lembretes } = useAgenda();
  return (
    <View style={[styles.tela, { backgroundColor: cores.fundo }]}>
      <Cabecalho
        iniciais={estudante.iniciais}
        foto={estudante.foto}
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
