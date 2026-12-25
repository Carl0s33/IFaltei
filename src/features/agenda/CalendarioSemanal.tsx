import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useTema } from '@/theme/TemaContext';
import { tipo, fontes } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { hoje } from '@/mocks/atividades';
import { useAgenda } from './AgendaContext';
import { nomeMes, deslocar, porExtenso } from './calendario';
const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
type Props = { data: string; semana: string[]; unico: boolean; selecionar: (dia: string) => void };
export function CalendarioSemanal({ data, semana, unico, selecionar }: Props) {
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const [expandido, expandir] = useState(false);
  const legenda = {
    Sábado: cores.atencao,
    Domingo: cores.perigo,
    Prova: cores.texto,
    Atividade: cores.ciano,
  };
  return (
    <View>
      <View style={base.entre}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: expandido }}
          style={styles.mes}
          onPress={() => expandir(!expandido)}
        >
          <Text style={[styles.titulo, { color: cores.texto }]}>{nomeMes(data)}</Text>
          <View style={expandido ? styles.acima : styles.abaixo}>
            <Icone nome="baixo" cor={cores.secundario} />
          </View>
        </Pressable>
        <View style={base.linha}>
          {([-7, 7] as const).map((passo) => (
            <Pressable
              key={passo}
              accessibilityRole="button"
              accessibilityLabel={passo < 0 ? 'Semana anterior' : 'Próxima semana'}
              style={base.acao}
              onPress={() => selecionar(deslocar(data, passo))}
            >
              <Icone nome={passo < 0 ? 'anterior' : 'proximo'} />
            </Pressable>
          ))}
        </View>
      </View>
      {expandido && (
        <View style={base.filtros}>
          {Array.from(
            { length: 12 },
            (_, i) => data.slice(0, 5) + String(i + 1).padStart(2, '0') + '-01',
          ).map((mes) => (
            <Pressable
              key={mes}
              style={base.acao}
              onPress={() => {
                selecionar(mes);
                expandir(false);
              }}
            >
              <Text style={[tipo.rotulo, { color: cores.ciano }]}>{nomeMes(mes).slice(0, 3)}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <View style={styles.semana}>
        {semana.map((dia, i) => {
          const ativo = unico && dia === data;
          const cor = ativo
            ? cores.sobreVerde
            : i === 0
              ? cores.perigo
              : i === 6
                ? cores.atencao
                : cores.texto;
          const tipos = new Set(atividades.filter((a) => a.data === dia).map((a) => a.tipo));
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={porExtenso(dia)}
              accessibilityState={{ selected: ativo }}
              key={dia}
              style={[styles.dia, ativo && { backgroundColor: cores.verde }]}
              onPress={() => selecionar(dia)}
            >
              <Text style={[styles.diaSemana, { color: cor }]}>
                {dia === hoje ? 'hoje' : dias[i]}
              </Text>
              <Text style={[tipo.numero, { color: cor }]}>{Number(dia.slice(-2))}</Text>
              <View style={styles.pontos}>
                {[...tipos].map((tipo) => (
                  <View key={tipo} style={[styles.ponto, { backgroundColor: legenda[tipo] }]} />
                ))}
              </View>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legenda}>
        {Object.entries(legenda).map(([nome, cor]) => (
          <View key={nome} style={base.linha}>
            <View style={[styles.ponto, { backgroundColor: cor }]} />
            <Text style={[tipo.legenda, { color: cores.secundario }]}>{nome}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  mes: { ...base.linha, minHeight: 48 },
  titulo: { ...tipo.titulo, fontSize: 22, lineHeight: 28, letterSpacing: -0.9 },
  semana: { flexDirection: 'row', marginHorizontal: -4, marginTop: 4 },
  abaixo: { transform: [{ rotate: '90deg' }] },
  acima: { transform: [{ rotate: '-90deg' }] },
  dia: { flex: 1, minHeight: 84, borderRadius: 48, alignItems: 'center', justifyContent: 'center' },
  diaSemana: { ...tipo.legenda, fontFamily: fontes.seminegrito },
  pontos: { flexDirection: 'row', gap: 4, height: 8 },
  ponto: { width: 8, height: 8, borderRadius: 2 },
  legenda: { ...base.filtros, columnGap: 16, marginTop: 8 },
});
