import { useContext } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { espaco, fontes, medidas } from '@/theme/design-system';
import { base } from './estilos';
import { Icone } from './Icone';
import { Avatar } from './Avatar';
import { AlternarTema } from './AlternarTema';
import { AcaoCircular } from './AcaoCircular';
import { Pulso } from './Pulso';
import { Vidro } from './Vidro';
import { Rolagem } from './Rolagem';
import { Entrada } from './Entrada';
type Props = {
  iniciais: string;
  foto?: string | null;
  perfilAtivo: boolean;
  abrirPerfil: () => void;
  abrirAgenda: () => void;
  pendentes: number;
};
export function Cabecalho({
  iniciais,
  foto,
  perfilAtivo,
  abrirPerfil,
  abrirAgenda,
  pendentes,
}: Props) {
  const { cores, sombra } = useTema();
  const y = useContext(Rolagem);
  const progresso = y?.interpolate({
    inputRange: [0, 64],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  return (
    <Entrada tipo="topo" style={styles.barra}>
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { opacity: progresso, boxShadow: sombra.repouso }]}
      />
      <Vidro progresso={progresso} />
      <View style={[styles.conteudo, { borderColor: cores.borderSubtle }]}>
        <View style={base.linha}>
          <Icone nome="marca" tamanho={32} />
          <Text style={[styles.nome, { color: cores.textPrimary }]}>IFaltei</Text>
        </View>
        <View style={styles.acoes}>
          <AlternarTema />
          <AcaoCircular
            rotulo={pendentes ? 'Ver agenda com pendências' : 'Ver agenda'}
            acionar={abrirAgenda}
          >
            <Icone nome="sino" />
            {pendentes > 0 && <Pulso key={pendentes} />}
          </AcaoCircular>
          <AcaoCircular rotulo="Abrir perfil" acionar={abrirPerfil} ativo={perfilAtivo}>
            <Avatar foto={foto} iniciais={iniciais} />
          </AcaoCircular>
        </View>
      </View>
    </Entrada>
  );
}
const styles = StyleSheet.create({
  barra: { position: 'absolute', top: 0, left: 0, right: 0, height: medidas.cabecalho },
  conteudo: {
    ...base.entre,
    flex: 1,
    paddingLeft: espaco.lg,
    paddingRight: espaco.sm,
    borderBottomWidth: 1,
  },
  nome: { fontFamily: fontes.titulo, fontSize: 22, letterSpacing: -1.1 },
  acoes: { flexDirection: 'row' },
});
