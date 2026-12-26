import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { useAgenda } from './AgendaContext';
import { hoje, nomeMes, deslocar, porExtenso, obterMes, obterSemana, mudarMes } from './calendario';
const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
type Props = {
  data: string;
  mensal: boolean;
  unico: boolean;
  selecionar: (dia: string, filtrar?: boolean) => void;
  alternar: () => void;
};
export function GradeAgenda({ data, mensal, unico, selecionar, alternar }: Props) {
  const { cores } = useTema();
  const { atividades } = useAgenda();
  const atual = hoje();
  const semanas = mensal ? obterMes(data) : [obterSemana(data)];
  const eventos = new Map<string, Set<string>>();
  for (const item of atividades) {
    const tipos = eventos.get(item.data) ?? new Set<string>();
    tipos.add(item.tipo);
    eventos.set(item.data, tipos);
  }
  const marcador = { Prova: cores.atencao, Atividade: cores.ciano };
  return (
    <View style={[styles.painel, { backgroundColor: cores.superficie, borderColor: cores.linha }]}>
      <View style={base.entre}>
        <Pressable
          accessibilityRole="button"
          style={styles.link}
          onPress={() => selecionar(atual, false)}
        >
          <Text style={[tipo.rotulo, { color: cores.ativo }]}>Hoje</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.link} onPress={alternar}>
          <Text style={[tipo.rotulo, { color: cores.ativo }]}>
            {mensal ? 'Ver semana' : 'Ver mês'}
          </Text>
        </Pressable>
      </View>
      <View style={base.entre}>
        {([-1, 1] as const).map((passo) => (
          <Pressable
            key={passo}
            accessibilityRole="button"
            accessibilityLabel={
              mensal
                ? passo < 0
                  ? 'Mês anterior'
                  : 'Próximo mês'
                : passo < 0
                  ? 'Semana anterior'
                  : 'Próxima semana'
            }
            style={base.acao}
            onPress={() =>
              selecionar(mensal ? mudarMes(data, passo) : deslocar(data, passo * 7), false)
            }
          >
            <Icone nome={passo < 0 ? 'anterior' : 'proximo'} />
          </Pressable>
        ))}
        <View pointerEvents="none" style={styles.titulo}>
          <Text style={[tipo.subtitulo, { color: cores.texto }]}>
            {nomeMes(data)} {data.slice(0, 4)}
          </Text>
        </View>
      </View>
      <View style={styles.linha}>
        {dias.map((d) => (
          <Text key={d} style={[styles.diaSemana, { color: cores.secundario }]}>
            {d}
          </Text>
        ))}
      </View>
      {semanas.map((semana) => (
        <View style={styles.linha} key={semana[0]}>
          {semana.map((dia) => {
            const ativo = unico && dia === data;
            const tipos = eventos.get(dia);
            if (mensal && dia.slice(0, 7) !== data.slice(0, 7))
              return <View key={dia} style={base.tela} />;
            return (
              <Pressable
                key={dia}
                accessibilityRole="button"
                accessibilityLabel={[porExtenso(dia), ...Array.from(tipos ?? [])].join(', ')}
                accessibilityState={{ selected: ativo }}
                style={styles.celula}
                onPress={() => selecionar(dia)}
              >
                <View
                  style={[
                    styles.dia,
                    dia === atual && { borderWidth: 1, borderColor: cores.ativo },
                    ativo && { backgroundColor: cores.primaria },
                  ]}
                >
                  <Text style={[tipo.rotulo, { color: ativo ? cores.sobrePrimaria : cores.texto }]}>
                    {Number(dia.slice(-2))}
                  </Text>
                  <View style={styles.pontos}>
                    {(['Prova', 'Atividade'] as const).map((t) =>
                      tipos?.has(t) ? (
                        <View
                          key={t}
                          style={[
                            styles.ponto,
                            t === 'Prova' && styles.prova,
                            { backgroundColor: ativo ? cores.sobrePrimaria : marcador[t] },
                          ]}
                        />
                      ) : null,
                    )}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
      <View style={styles.legenda}>
        {Object.entries(marcador).map(([t, cor]) => (
          <View key={t} style={base.linha}>
            <View style={[styles.ponto, t === 'Prova' && styles.prova, { backgroundColor: cor }]} />
            <Text style={[tipo.legenda, { color: cores.secundario }]}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  painel: { paddingHorizontal: 8, paddingBottom: 12, borderRadius: 20, borderWidth: 1 },
  link: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  titulo: { position: 'absolute', left: 44, right: 44, alignItems: 'center' },
  linha: { flexDirection: 'row' },
  diaSemana: { ...tipo.legenda, flex: 1, textAlign: 'center', marginVertical: 6 },
  celula: { flex: 1, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  dia: {
    width: '95%',
    minHeight: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 5,
  },
  pontos: { flexDirection: 'row', gap: 3, height: 7 },
  ponto: { width: 6, height: 6, borderRadius: 3 },
  prova: { borderRadius: 1, width: 9 },
  legenda: { ...base.linha, justifyContent: 'center', gap: 22, marginTop: 10 },
});
