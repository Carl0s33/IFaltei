import { useRolagem } from '@/ui/Rolagem';
import { Entrada } from '@/ui/Entrada';
import { EstadoVazio } from '@/ui/EstadoVazio';
import { espaco, estados, tipo } from '@/theme/design-system';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { base } from '@/ui/estilos';
import { Filtro } from '@/ui/Filtro';
import { useSessao } from '@/features/autenticacao/AuthContext';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useTema } from '@/theme/TemaContext';
import { CardMateria } from './CardMateria';
import { useMaterias, filtros } from './useMaterias';
export function TelaMaterias() {
  const rolagem = useRolagem();
  const { cores } = useTema();
  const { estudante } = useSessao();
  const { visiveis, filtro, selecionar } = useMaterias();
  const legenda = [tipo.corpo, { color: cores.textSecondary }];
  return (
    <FlatList
      {...rolagem}
      contentContainerStyle={styles.lista}
      data={visiveis}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={styles.topo}>
          <Text style={[tipo.titulo, { color: cores.textPrimary }]}>Matérias</Text>
          <Text style={legenda}>Período {estudante.periodo}</Text>
          <View style={styles.filtros}>
            <Filtro
              opcoes={filtros}
              valor={filtro}
              selecionar={selecionar}
              marcador={(nome) => (nome === 'Todas' ? undefined : cores[estados[nome].cor])}
            />
          </View>
        </View>
      }
      ListEmptyComponent={
        <EstadoVazio
          icone="materias"
          titulo="Nenhuma matéria aqui"
          detalhe="Confira as outras situações ou consulte o período no SUAP."
        />
      }
      renderItem={({ item, index }) => (
        <Entrada indice={index}>
          <CardMateria materia={item} />
        </Entrada>
      )}
      ListFooterComponent={
        <View style={styles.rodape}>
          <Text style={[tipo.legenda, { color: cores.textSecondary }]}>
            As metas estimam a média 60 antes da avaliação final. A frequência também conta. Cada
            segmento representa uma falta permitida pelo limite estimado.
          </Text>
          <AvisoInstitucional />
        </View>
      }
    />
  );
}
const styles = StyleSheet.create({
  lista: { ...base.conteudo, gap: espaco.md },
  topo: { gap: espaco.xs, marginBottom: espaco.sm },
  filtros: { marginTop: espaco.md },
  rodape: { gap: espaco.xl, marginTop: espaco.md },
});
