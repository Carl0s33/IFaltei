import { FlatList, View, Text, StyleSheet } from 'react-native';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Filtro } from '@/ui/Filtro';
import { useSessao } from '@/features/autenticacao/AuthContext';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useTema } from '@/theme/TemaContext';
import { CardMateria } from './CardMateria';
import { useMaterias, filtros } from './useMaterias';
export function TelaMaterias() {
  const { cores } = useTema();
  const { estudante } = useSessao();
  const { visiveis, filtro, selecionar } = useMaterias();
  const legenda = [tipo.corpo, { color: cores.secundario }];
  return (
    <FlatList
      contentContainerStyle={styles.lista}
      data={visiveis}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={styles.topo}>
          <Text style={[tipo.titulo, { color: cores.texto }]}>Matérias</Text>
          <Text style={legenda}>Período {estudante.periodo} · somente leitura</Text>
          <View style={styles.filtros}>
            {filtros.map((nome) => (
              <Filtro
                key={nome}
                texto={nome}
                ativo={nome === filtro}
                selecionar={() => selecionar(nome)}
              />
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={<Text style={legenda}>Nenhuma matéria neste filtro.</Text>}
      renderItem={({ item }) => <CardMateria materia={item} />}
      ListFooterComponent={
        <View style={styles.rodape}>
          <Text style={[tipo.legenda, { color: cores.secundario }]}>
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
  lista: { ...base.conteudo, gap: 14 },
  topo: { gap: 4, marginBottom: 8 },
  filtros: { ...base.filtros, marginTop: 12 },
  rodape: { gap: 20, marginTop: 12 },
});
