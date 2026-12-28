import { useTransicao } from '@/ui/movimento';
import { raio, espaco, tipo, fontes } from '@/theme/design-system';
import { Animated, Pressable, Text, View, StyleSheet } from 'react-native';
import { Icone, type NomeIcone } from '@/ui/Icone';
import { base } from '@/ui/estilos';
import { useTema } from '@/theme/TemaContext';
type Props = {
  icone: NomeIcone;
  texto: string;
  ativo?: boolean;
  acionar: () => void;
  divisor?: boolean;
  destrutivo?: boolean;
};
export function OpcaoPerfil({ icone, texto, ativo, acionar, divisor, destrutivo }: Props) {
  const { cores } = useTema();
  const deslocamento = useTransicao(ativo ? 20 : 0);
  const cor = destrutivo ? cores.danger : cores.textPrimary;
  return (
    <Pressable
      accessibilityRole={ativo === undefined ? 'button' : 'switch'}
      aria-checked={ativo}
      onPress={acionar}
      style={({ pressed }) => [
        styles.linha,
        pressed && { backgroundColor: cores.surfaceOverlay },
        divisor && { borderTopWidth: 1, borderColor: cores.borderSubtle },
      ]}
    >
      <Icone nome={icone} tamanho={22} cor={cor} />
      <Text style={[styles.nome, { color: cor }]}>{texto}</Text>
      {ativo !== undefined && (
        <View
          style={[styles.trilho, { backgroundColor: ativo ? cores.accent : cores.textSecondary }]}
        >
          <Animated.View
            style={[
              styles.circulo,
              {
                backgroundColor: ativo ? cores.accentContrast : cores.surface,
                transform: [{ translateX: deslocamento }],
              },
            ]}
          />
        </View>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  linha: { ...base.linha, gap: espaco.lg, minHeight: 56, paddingHorizontal: espaco.lg },
  nome: { ...tipo.corpo, fontFamily: fontes.seminegrito, flex: 1 },
  trilho: { width: 48, height: 28, borderRadius: raio.full, padding: espaco.xs },

  circulo: { width: 20, height: 20, borderRadius: raio.full },
});
