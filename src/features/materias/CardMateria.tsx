import { View, Text, StyleSheet } from 'react-native';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { useTema } from '@/theme/TemaContext';
import { BarraFaltas } from './BarraFaltas';
import { NotasMateria } from './NotasMateria';
import type { Materia } from './materias.types';
export function CardMateria({ materia }: { materia: Materia }) {
  const { cores } = useTema();
  const { restantes, situacao } = materia;
  const { limite, registradas, nome } = materia;
  const seguro = situacao === 'Seguro';
  const [fundo, cor] = {
    Seguro: [cores.fundo, cores.texto],
    Atenção: [cores.fundoAtencao, cores.atencao],
    Limite: [cores.fundoLimite, cores.perigo],
  }[situacao];
  const texto = { color: cores.texto };
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: fundo },
        seguro && [styles.seguro, { borderColor: cores.linha }],
      ]}
    >
      <View style={base.entre}>
        <Text style={[tipo.forte, base.tela, texto]}>{nome}</Text>
        <Text style={[tipo.rotulo, texto, !seguro && styles.sublinhado]}>{situacao}</Text>
      </View>
      <View style={styles.contagem}>
        <Text style={[tipo.legenda, texto, base.tela]}>
          <Text style={tipo.numero}>{restantes}</Text>
          {restantes === 1 ? ' falta sobrando' : ' faltas sobrando'}
        </Text>
        <Text style={[tipo.legenda, texto]}>
          {registradas}/{limite} usadas
        </Text>
      </View>
      <BarraFaltas limite={limite} registradas={registradas} cor={cor} />
      <NotasMateria notas={materia.notas} media={materia.media} />
    </View>
  );
}
const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 8 },
  seguro: { paddingVertical: 12, paddingHorizontal: 0, borderRadius: 0, borderBottomWidth: 1 },
  contagem: { ...base.entre, marginTop: 4, minHeight: 28 },
  sublinhado: { textDecorationLine: 'underline' },
});
