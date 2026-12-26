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

  const [fundo, cor] = {
    Seguro: [cores.fundoSeguro, cores.ativo],
    Atenção: [cores.fundoAtencao, cores.atencao],
    Limite: [cores.fundoLimite, cores.perigo],
  }[situacao];
  const texto = { color: cores.texto };
  return (
    <View style={[styles.card, { backgroundColor: cores.superficie, borderColor: cores.linha }]}>
      <View style={base.entre}>
        <Text style={[tipo.forte, base.tela, texto]}>{nome}</Text>
        <Text style={[styles.selo, { backgroundColor: fundo, color: cor }]}>{situacao}</Text>
      </View>
      <View style={styles.contagem}>
        <Text style={[tipo.legenda, texto, base.tela]}>
          <Text style={[tipo.numero, { color: cor }]}>{restantes}</Text>
          {restantes === 1 ? ' falta sobrando' : ' faltas sobrando'}
        </Text>
        <Text style={[tipo.legenda, { color: cores.secundario }]}>
          {registradas}/{limite} usadas
        </Text>
      </View>
      <BarraFaltas limite={limite} registradas={registradas} cor={cor} />
      <NotasMateria notas={materia.notas} media={materia.media} />
      {materia.metaNota ? (
        <Text style={[styles.meta, { color: cores.texto, backgroundColor: cores.fundo }]}>
          {materia.metaNota}
        </Text>
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  meta: { ...tipo.rotulo, marginTop: 12, padding: 10, borderRadius: 10, textAlign: 'center' },
  card: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    boxShadow: '0 3px 9px rgba(0,25,18,0.06)',
  },
  selo: {
    ...tipo.rotulo,
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 16,
  },
  contagem: { ...base.entre, marginTop: 12, minHeight: 28 },
});
