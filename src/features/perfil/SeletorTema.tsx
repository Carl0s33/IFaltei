import { StyleSheet, Text, View } from 'react-native';
import { espaco, nomes, opcoes, tipo } from '@/theme/design-system';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { PreviaTema } from './PreviaTema';
import { Entrada } from '@/ui/Entrada';
export function SeletorTema() {
  const { cores, paleta } = useTema();
  return (
    <View style={styles.area}>
      <View style={base.entre}>
        <Text style={[tipo.tituloCartao, { color: cores.textPrimary }]}>Aparência</Text>
        <Entrada key={paleta}>
          <Text style={[tipo.legenda, { color: cores.accent }]}>{nomes[paleta]}</Text>
        </Entrada>
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Tema do aplicativo"
        style={styles.grade}
      >
        {opcoes.map((id) => (
          <PreviaTema key={id} id={id} />
        ))}
      </View>
      {paleta === 'contraste' && (
        <Entrada>
          <Text style={[tipo.legenda, { color: cores.textSecondary }]}>
            Escolha outro tema para voltar ao modo claro ou escuro.
          </Text>
        </Entrada>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  area: { padding: espaco.lg, gap: espaco.md },
  grade: { ...base.filtros, gap: espaco.md },
});
