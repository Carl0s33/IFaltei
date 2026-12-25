import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Botao } from '@/ui/Botao';
import { estudante } from '@/mocks/estudante';
import { materias } from '@/mocks/materias';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { CardMateria } from '../materias/CardMateria';
import { calcularFaltas } from '../materias/calculoFaltas';
import { useAgenda } from '../agenda/AgendaContext';
export function TelaInicio() {
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const alertas = materias.filter((item) => calcularFaltas(item).situacao !== 'Seguro');
  const pendentes = atividades.filter((item) => !item.feita).length;
  return (
    <ScrollView contentContainerStyle={[base.conteudo, base.bloco]}>
      <Text style={[tipo.titulo, { color: cores.texto }]}>
        Olá, {estudante.nome.split(' ')[0]}!
      </Text>
      <Text style={[tipo.corpo, { color: cores.secundario }]}>
        Período {estudante.periodo} · dados de exemplo
      </Text>
      <Text style={[tipo.subtitulo, { color: cores.texto }]}>Alertas de faltas</Text>
      <View style={base.bloco}>
        {alertas.map((item) => (
          <CardMateria key={item.id} materia={item} />
        ))}
      </View>
      <Botao texto="Ver todas as matérias" aoPressionar={() => router.replace('/materias')} />
      <Botao
        texto={'Agenda · pendentes (' + pendentes + ')'}
        aoPressionar={() => router.replace('/agenda')}
      />
      <AvisoInstitucional />
    </ScrollView>
  );
}
