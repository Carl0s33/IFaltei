import { Pressable, StyleSheet, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { useSessao } from '@/features/autenticacao/AuthContext';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { CardMateria } from '../materias/CardMateria';
import { useAgenda } from '../agenda/AgendaContext';
export function TelaInicio() {
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const { estudante, materias } = useSessao();
  const alertas = materias.filter((item) => item.situacao !== 'Seguro');
  const pendentes = atividades.filter((item) => !item.feita).length;
  return (
    <ScrollView contentContainerStyle={[base.conteudo, base.bloco]}>
      <Text style={[tipo.titulo, { color: cores.texto }]}>
        Olá, {estudante.nome.split(' ')[0]}!
      </Text>
      <Text style={[tipo.legenda, { color: cores.secundario, marginTop: -10 }]}>
        Período letivo {estudante.periodo}
      </Text>
      <View style={base.linha}>
        {(
          [
            ['Matérias', materias.length, 'materias', '/materias'],
            ['Pendências', pendentes, 'agenda', '/agenda'],
          ] as const
        ).map(([titulo, total, icone, rota]) => (
          <Pressable
            key={rota}
            accessibilityRole="button"
            onPress={() => router.replace(rota)}
            style={[
              styles.resumo,
              { backgroundColor: cores.fundoSeguro, borderWidth: 1, borderColor: cores.linha },
            ]}
          >
            <View style={base.entre}>
              <Icone nome={icone} cor={cores.ativo} />
              <Icone nome="proximo" tamanho={16} cor={cores.ativo} />
            </View>
            <Text style={[tipo.titulo, { color: cores.texto }]}>{total}</Text>
            <Text style={[tipo.rotulo, { color: cores.secundario }]}>{titulo}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={[tipo.subtitulo, { color: cores.texto }]}>Alertas de faltas</Text>
      <View style={base.bloco}>
        {alertas.map((item) => (
          <CardMateria key={item.id} materia={item} />
        ))}
      </View>
      {alertas.length === 0 && (
        <Text style={[tipo.corpo, { color: cores.secundario }]}>
          Nenhuma matéria em alerta neste período.
        </Text>
      )}
      <AvisoInstitucional />
    </ScrollView>
  );
}
const styles = StyleSheet.create({ resumo: { flex: 1, padding: 16, borderRadius: 20, gap: 4 } });
