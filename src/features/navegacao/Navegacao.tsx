import { useRef, useState, useLayoutEffect, type ComponentRef } from 'react';

import { BlurTargetView } from 'expo-blur';
import { AlvoVidro } from '@/ui/Vidro';
import { Rolagem } from '@/ui/Rolagem';
import { Entrada } from '@/ui/Entrada';
import { larguraMaxima } from '@/theme/design-system';
import { Slot, router, usePathname } from 'expo-router';
import { Animated, View, StyleSheet } from 'react-native';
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
  const alvo = useRef<ComponentRef<typeof View>>(null);
  const [y] = useState(() => new Animated.Value(0));
  useLayoutEffect(() => y.setValue(0), [caminho, y]);
  const { estudante } = useSessao();
  const { atividades, lembretes } = useAgenda();
  return (
    <View style={[styles.tela, { backgroundColor: cores.bg }]}>
      <AlvoVidro.Provider value={alvo}>
        <Rolagem.Provider value={y}>
          <BlurTargetView style={{ flex: 1 }} ref={alvo}>
            <Entrada key={caminho} tipo="rota" style={{ flex: 1 }}>
              <Slot />
            </Entrada>
          </BlurTargetView>
          <Cabecalho
            iniciais={estudante.iniciais}
            foto={estudante.foto}
            perfilAtivo={caminho === '/perfil'}
            abrirPerfil={() => router.replace('/perfil')}
            abrirAgenda={() => router.replace('/agenda')}
            pendentes={lembretes ? atividades.filter((item) => !item.feita).length : 0}
          />

          <BarraAbas />
        </Rolagem.Provider>
      </AlvoVidro.Provider>
    </View>
  );
}
const styles = StyleSheet.create({
  tela: { flex: 1, width: '100%', maxWidth: larguraMaxima, alignSelf: 'center' },
});
