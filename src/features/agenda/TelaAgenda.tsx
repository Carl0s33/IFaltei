import { useRolagem } from '@/ui/Rolagem';
import { Entrada } from '@/ui/Entrada';
import { EstadoVazio } from '@/ui/EstadoVazio';
import { espaco, tipo } from '@/theme/design-system';
import { FlatList, Text, View, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Botao } from '@/ui/Botao';
import { Filtro } from '@/ui/Filtro';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useAgenda } from './AgendaContext';
import { GradeAgenda } from './GradeAgenda';
import { CardAtividade } from './CardAtividade';
import { EditorAtividade } from './EditorAtividade';
import { hoje, obterSemana, porExtenso, type Atividade } from './calendario';
export function TelaAgenda() {
  const rolagem = useRolagem();
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const [data, definirData] = useState(hoje);
  const [unico, definirUnico] = useState(false);
  const [mensal, definirMensal] = useState(true);
  const [edicao, editar] = useState<Atividade | 'nova' | null>(null);
  const semana = obterSemana(data);
  const todas = atividades.filter((item) =>
    unico
      ? item.data === data
      : mensal
        ? item.data.slice(0, 7) === data.slice(0, 7)
        : semana.includes(item.data),
  );
  const grupos = {
    Todas: todas,
    Pendentes: todas.filter((a) => !a.feita),
    Feitas: todas.filter((a) => a.feita),
  };
  const [filtro, filtrar] = useState<keyof typeof grupos>('Todas');
  function selecionar(dia: string, filtrarDia = true) {
    definirUnico(filtrarDia && (dia !== data || !unico));
    definirData(dia);
  }
  const legenda = [tipo.legenda, { color: cores.textSecondary }];
  return (
    <>
      <FlatList
        {...rolagem}
        data={grupos[filtro]}
        contentContainerStyle={styles.lista}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <Text style={[tipo.titulo, { color: cores.textPrimary }]}>Agenda</Text>
            <View style={styles.navegar}>
              <Botao texto="Nova atividade" icone="mais" aoPressionar={() => editar('nova')} />
            </View>
            <Entrada key={String(mensal)}>
              <GradeAgenda
                {...{
                  data,
                  mensal,
                  unico,
                  selecionar,
                  alternar: () => {
                    definirMensal(!mensal);
                    definirUnico(false);
                  },
                }}
              />
            </Entrada>
            <View style={styles.filtros}>
              <Filtro
                opcoes={['Todas', 'Pendentes', 'Feitas'] as const}
                valor={filtro}
                selecionar={filtrar}
                contagem={(nome) => grupos[nome].length}
              />
            </View>
            <Text style={legenda}>
              {unico
                ? 'Só este dia. Toque nele de novo para ver tudo.'
                : 'Toque em um dia para ver os compromissos.'}
            </Text>
            <Text style={[styles.data, { color: cores.textPrimary }]}>
              {unico ? porExtenso(data) : mensal ? 'Neste mês' : 'Nesta semana'}
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <Entrada indice={index}>
            <CardAtividade item={item} abrir={() => editar(item)} />
          </Entrada>
        )}
        ListEmptyComponent={
          <EstadoVazio
            icone="agenda"
            titulo="Nenhum compromisso"
            detalhe="Escolha outro dia ou crie uma atividade."
          />
        }
        ListFooterComponent={
          <View style={styles.rodape}>
            <AvisoInstitucional />
          </View>
        }
      />
      {edicao && <EditorAtividade item={edicao} data={data} fechar={() => editar(null)} />}
    </>
  );
}
const styles = StyleSheet.create({
  navegar: { marginVertical: espaco.sm },
  lista: { ...base.conteudo, gap: espaco.sm },
  filtros: { marginTop: espaco.lg, marginBottom: espaco.xl },
  data: { ...tipo.subtitulo, marginTop: espaco.sm },
  rodape: { marginTop: espaco.lg, gap: espaco.xl },
});
