import { FlatList, Text, View, StyleSheet } from 'react-native';
import { useState } from 'react';
import { hoje } from '@/mocks/atividades';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Botao } from '@/ui/Botao';
import { Filtro } from '@/ui/Filtro';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useAgenda } from './AgendaContext';
import { CalendarioSemanal } from './CalendarioSemanal';
import { CardAtividade } from './CardAtividade';
import { EditorAtividade } from './EditorAtividade';
import { obterSemana, porExtenso, type Atividade } from './calendario';
export function TelaAgenda() {
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const [data, definirData] = useState(hoje);
  const [unico, definirUnico] = useState(true);
  const [edicao, editar] = useState<Atividade | 'nova' | null>(null);
  const semana = obterSemana(data);
  const todas = atividades.filter((item) =>
    unico ? item.data === data : semana.includes(item.data),
  );
  const grupos = {
    Todas: todas,
    Pendentes: todas.filter((a) => !a.feita),
    Feitas: todas.filter((a) => a.feita),
  };
  const [filtro, filtrar] = useState<keyof typeof grupos>('Todas');
  function selecionar(dia: string) {
    definirUnico(dia !== data || !unico);
    definirData(dia);
  }
  const legenda = [tipo.legenda, { color: cores.secundario }];
  return (
    <>
      <FlatList
        data={grupos[filtro]}
        contentContainerStyle={styles.lista}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <Text style={[tipo.titulo, { color: cores.texto }]}>Agenda</Text>
            <CalendarioSemanal {...{ data, semana, unico, selecionar }} />
            <View style={styles.filtros}>
              {(['Todas', 'Pendentes', 'Feitas'] as const).map((nome) => (
                <Filtro
                  key={nome}
                  redondo
                  texto={nome + '  ' + grupos[nome].length}
                  ativo={nome === filtro}
                  selecionar={() => filtrar(nome)}
                />
              ))}
            </View>
            <Text style={legenda}>
              {unico
                ? 'Só este dia. Toque nele de novo para ver tudo.'
                : 'Semana inteira. Toque em um dia para filtrar.'}
            </Text>
            <Text style={[styles.data, { color: cores.texto }]}>
              {unico ? porExtenso(data) : 'Nesta semana'}
            </Text>
          </View>
        }
        renderItem={({ item }) => <CardAtividade item={item} abrir={() => editar(item)} />}
        ListEmptyComponent={<Text style={legenda}>Nenhum compromisso neste filtro.</Text>}
        ListFooterComponent={
          <View style={styles.rodape}>
            <Botao texto="Nova atividade" icone="mais" aoPressionar={() => editar('nova')} />
            <AvisoInstitucional />
          </View>
        }
      />
      {edicao && <EditorAtividade item={edicao} data={data} fechar={() => editar(null)} />}
    </>
  );
}
const styles = StyleSheet.create({
  lista: { ...base.conteudo, gap: 8 },
  filtros: { ...base.filtros, marginTop: 16, marginBottom: 20 },
  data: { ...tipo.subtitulo, marginTop: 8 },
  rodape: { marginTop: 16, gap: 24 },
});
