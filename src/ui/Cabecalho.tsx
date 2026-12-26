import { Pressable, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { fontes } from '@/theme/tipografia';
import { base } from './estilos';
import { Icone } from './Icone';
import { Avatar } from './Avatar';
import { AlternarTema } from './AlternarTema';
type Props = {
  iniciais: string;
  foto?: string | null;
  perfilAtivo: boolean;
  abrirPerfil: () => void;
  abrirAgenda: () => void;
  pendente: boolean;
};
export function Cabecalho({
  iniciais,
  foto,
  perfilAtivo,
  abrirPerfil,
  abrirAgenda,
  pendente,
}: Props) {
  const { cores } = useTema();
  return (
    <View style={[styles.barra, { borderColor: cores.divisor }]}>
      <View style={styles.marca}>
        <Icone nome="marca" tamanho={32} />
        <Text style={[styles.nome, { color: cores.texto }]}>IFaltei</Text>
      </View>
      <View style={styles.acoes}>
        <AlternarTema />
        <Pressable
          style={base.acao}
          accessibilityRole="button"
          accessibilityLabel="Ver lembretes na agenda"
          onPress={abrirAgenda}
        >
          <Icone nome="sino" />
          {pendente && (
            <View
              style={[styles.ponto, { backgroundColor: cores.primaria, borderColor: cores.fundo }]}
            />
          )}
        </Pressable>
        <Pressable
          style={[base.acao, styles.perfil, perfilAtivo && { backgroundColor: cores.segmento }]}
          accessibilityRole="button"
          accessibilityLabel="Abrir perfil"
          onPress={abrirPerfil}
        >
          <Avatar foto={foto} iniciais={iniciais} />
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  barra: {
    ...base.entre,
    minHeight: 57,
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 4,
    borderBottomWidth: 1,
  },
  marca: { ...base.linha, gap: 10, flexShrink: 1 },
  nome: { fontFamily: fontes.titulo, fontSize: 22, letterSpacing: -1.1, flexShrink: 1 },
  acoes: { flexDirection: 'row', gap: 2 },
  ponto: {
    position: 'absolute',
    top: 10,
    left: 26,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  perfil: { borderRadius: 24 },
});
