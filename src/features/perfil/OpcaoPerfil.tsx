import { Pressable, Text, View, StyleSheet } from 'react-native';
import { Icone, type NomeIcone } from '@/ui/Icone';
import { base } from '@/ui/estilos';
import { tipo, fontes } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
type Props = {
  icone: NomeIcone;
  texto: string;
  ativo?: boolean;
  acionar: () => void;
  perigo?: boolean;
  divisor?: boolean;
};
export function OpcaoPerfil({ icone, texto, ativo, acionar, perigo, divisor }: Props) {
  const { cores } = useTema();
  const cor = perigo ? cores.perigo : cores.texto;
  return (
    <Pressable
      accessibilityRole={ativo === undefined ? 'button' : 'switch'}
      accessibilityState={{ checked: ativo }}
      onPress={acionar}
      style={[styles.linha, divisor && { borderTopWidth: 1, borderColor: cores.linha }]}
    >
      <Icone nome={icone} tamanho={22} cor={cor} />
      <Text style={[styles.nome, { color: cor }]}>{texto}</Text>
      {ativo !== undefined && (
        <View
          style={[
            styles.trilho,
            { backgroundColor: ativo ? cores.verde : cores.secundario },
            ativo && styles.ativo,
          ]}
        >
          <View style={[styles.circulo, { backgroundColor: cores.superficie }]} />
        </View>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  linha: { ...base.linha, gap: 16, minHeight: 56, paddingHorizontal: 16 },
  nome: { ...tipo.corpo, fontFamily: fontes.seminegrito, flex: 1 },
  trilho: { width: 48, height: 28, borderRadius: 14, padding: 3 },
  ativo: { alignItems: 'flex-end' },
  circulo: { width: 22, height: 22, borderRadius: 11 },
});
