import { Botao } from '@/ui/Botao';
import { Entrada } from '@/ui/Entrada';
import { espaco, raio, tipo } from '@/theme/design-system';
import { Cartao } from '@/ui/Cartao';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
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
  const marcador = { Prova: cores.textPrimary, Atividade: cores.accent };
  return (
    <Cartao style={styles.painel}>
      <View style={base.entre}>
        <Botao variante="ghost" texto="Hoje" aoPressionar={() => selecionar(atual, false)} />
        <Botao variante="ghost" texto={mensal ? 'Ver semana' : 'Ver mês'} aoPressionar={alternar} />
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
          <Text style={[tipo.subtitulo, { color: cores.textPrimary }]}>
            {nomeMes(data)} {data.slice(0, 4)}
          </Text>
        </View>
      </View>
      <View style={styles.linha}>
        {dias.map((d) => (
          <Text key={d} style={[styles.diaSemana, { color: cores.textSecondary }]}>
            {d}
          </Text>
        ))}
      </View>
      <Entrada key={semanas[0][0]}>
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
                  aria-pressed={ativo}
                  style={({ pressed }) => [styles.celula, pressed && { opacity: 0.75 }]}
                  onPress={() => selecionar(dia)}
                >
                  <View
                    style={[
                      styles.dia,
                      dia === atual && { borderWidth: 1, borderColor: cores.accent },
                      ativo && { backgroundColor: cores.accent },
                    ]}
                  >
                    <Text
                      style={[
                        tipo.rotulo,
                        { color: ativo ? cores.accentContrast : cores.textPrimary },
                      ]}
                    >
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
                              { backgroundColor: ativo ? cores.accentContrast : marcador[t] },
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
      </Entrada>
      <View style={styles.legenda}>
        {Object.entries(marcador).map(([t, cor]) => (
          <View key={t} style={base.linha}>
            <View style={[styles.ponto, t === 'Prova' && styles.prova, { backgroundColor: cor }]} />
            <Text style={[tipo.legenda, { color: cores.textSecondary }]}>{t}</Text>
          </View>
        ))}
      </View>
    </Cartao>
  );
}
const styles = StyleSheet.create({
  painel: { paddingHorizontal: espaco.sm, paddingBottom: espaco.md },
  titulo: { position: 'absolute', left: 44, right: 44, alignItems: 'center' },
  linha: { flexDirection: 'row' },
  diaSemana: { ...tipo.legenda, flex: 1, textAlign: 'center', marginVertical: espaco.sm },
  celula: { flex: 1, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  dia: {
    width: '95%',
    minHeight: 40,
    borderRadius: raio.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: espaco.xs,
  },
  pontos: { flexDirection: 'row', gap: espaco.xs, height: 7 },
  ponto: { width: 6, height: 6, borderRadius: raio.full },
  prova: { borderRadius: raio.full, width: 12 },
  legenda: { ...base.linha, justifyContent: 'center', gap: espaco.xl, marginTop: espaco.sm },
});
