import { FlatList, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo, espaco } from '@/theme/design-system';
import { base } from '@/ui/estilos';
import { Entrada } from '@/ui/Entrada';
import { EstadoVazio } from '@/ui/EstadoVazio';
import { useRolagem } from '@/ui/Rolagem';
import { useSessao } from '../autenticacao/AuthContext';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { CardMateria } from '../materias/CardMateria';
import { ResumoPeriodo } from './ResumoPeriodo';
export function TelaInicio() {
  const { cores } = useTema();
  const rolagem = useRolagem();
  const { estudante, materias } = useSessao();
  const alertas = materias
    .filter((m) => m.situacao !== 'Seguro')
    .sort((a, b) => a.restantes - b.restantes);
  return (
    <FlatList
      {...rolagem}
      contentContainerStyle={styles.lista}
      data={alertas}
      keyExtractor={(m) => m.id}
      ListHeaderComponent={
        <View style={base.bloco}>
          <Text style={[tipo.titulo, { color: cores.textPrimary }]}>
            Olá, {estudante.nome.split(' ')[0]}!
          </Text>
          <ResumoPeriodo />
          <Text style={[tipo.subtitulo, { color: cores.textPrimary }]}>Alertas de faltas</Text>
        </View>
      }
      renderItem={({ item, index }) => (
        <Entrada indice={index}>
          <CardMateria materia={item} />
        </Entrada>
      )}
      ListEmptyComponent={
        <EstadoVazio
          icone="materias"
          titulo={materias.length ? 'Frequência em dia' : 'Sem matérias'}
          detalhe={
            materias.length
              ? 'Nenhuma matéria em alerta neste período.'
              : 'Consulte seu vínculo no SUAP.'
          }
        />
      }
      ListFooterComponent={<AvisoInstitucional />}
    />
  );
}
const styles = StyleSheet.create({ lista: { ...base.conteudo, gap: espaco.lg } });
