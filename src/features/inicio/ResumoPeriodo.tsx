import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSessao } from '../autenticacao/AuthContext';
import { useAgenda } from '../agenda/AgendaContext';
import { useTema } from '@/theme/TemaContext';
import { estados, espaco, raio, tipo } from '@/theme/design-system';
import { Cartao } from '@/ui/Cartao';
import { Botao } from '@/ui/Botao';
import { base } from '@/ui/estilos';
export function ResumoPeriodo() {
  const { materias, estudante } = useSessao();
  const { atividades } = useAgenda();
  const { cores } = useTema();
  const pendentes = atividades.filter((a) => !a.feita).length;
  const grupos = (['Seguro', 'Atenção', 'Limite'] as const).map((nome) => ({
    nome,
    total: materias.filter((m) => m.situacao === nome).length,
    cor: cores[estados[nome].cor],
  }));
  return (
    <Cartao style={styles.cartao}>
      <View style={base.entre}>
        <Text style={[tipo.legenda, { color: cores.textSecondary }]}>
          Período {estudante.periodo}
        </Text>
        <Botao
          variante="ghost"
          texto="Matérias"
          icone="materias"
          aoPressionar={() => router.replace('/materias')}
        />
      </View>
      <View
        style={styles.faixa}
        accessible
        accessibilityLabel={grupos.map((g) => g.nome + ' ' + g.total).join(', ')}
      >
        {grupos.map(({ total, nome, cor }) =>
          total > 0 ? (
            <View key={nome} style={[styles.marca, { flex: total, backgroundColor: cor }]} />
          ) : null,
        )}
      </View>
      <View style={styles.grupos}>
        {grupos.map(({ nome, total, cor }) => (
          <View key={nome} style={styles.grupo}>
            <Text style={[tipo.metrica, { color: cores.textPrimary }]}>{total}</Text>
            <View style={styles.legenda}>
              <View style={[styles.ponto, { backgroundColor: cor }]} />
              <Text style={[tipo.detalhe, { color: cores.textSecondary }]}>{nome}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={[styles.agenda, { borderColor: cores.borderSubtle }]}>
        <Text style={[base.tela, tipo.legenda, { color: cores.textSecondary }]}>
          {pendentes === 0
            ? 'Sem pendências'
            : pendentes === 1
              ? '1 compromisso pendente'
              : pendentes + ' compromissos pendentes'}
        </Text>
        <Botao
          variante="ghost"
          icone="agenda"
          texto="Agenda"
          aoPressionar={() => router.replace('/agenda')}
        />
      </View>
    </Cartao>
  );
}
const styles = StyleSheet.create({
  cartao: { paddingHorizontal: espaco.lg, paddingVertical: espaco.sm },
  faixa: { flexDirection: 'row', gap: espaco.xs, marginVertical: espaco.sm },
  marca: { height: 8, borderRadius: raio.full },
  grupos: { ...base.filtros, marginBottom: espaco.lg },
  grupo: { flexGrow: 1, minWidth: 68 },
  legenda: { ...base.linha, gap: espaco.xs },
  ponto: { height: 6, width: 6, borderRadius: raio.full },
  agenda: { ...base.entre, borderTopWidth: 1, paddingTop: espaco.sm },
});
