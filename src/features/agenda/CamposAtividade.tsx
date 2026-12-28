import { Entrada } from '@/ui/Entrada';
import { espaco, raio, tipo } from '@/theme/design-system';
import { Text, Pressable, TextInput, View, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { deslocar, dataLocal, type Atividade } from './calendario';
type Props = { valor: Atividade; alterar: (valor: Atividade) => void; escolher: () => void };
export function CamposAtividade({ valor, alterar, escolher }: Props) {
  const { cores } = useTema();
  const rotulo = [styles.rotulo, { color: cores.textSecondary }];
  const campo = [
    styles.campo,
    { color: cores.textPrimary, borderColor: cores.borderStrong, backgroundColor: cores.bg },
  ];
  return (
    <>
      <View style={[styles.tipos, { backgroundColor: cores.bg }]}>
        {(['Atividade', 'Prova'] as const).map((nome) => {
          const ativo = valor.tipo === nome;
          return (
            <Pressable
              key={nome}
              accessibilityRole="radio"
              aria-checked={ativo}
              onPress={() => alterar({ ...valor, tipo: nome })}
              style={[
                styles.opcao,
                ativo && {
                  backgroundColor: cores.surfaceOverlay,
                  borderColor: cores.accent,
                  borderWidth: 1,
                },
              ]}
            >
              <Entrada key={String(ativo)}>
                <Text style={[tipo.rotulo, { color: ativo ? cores.accent : cores.textSecondary }]}>
                  {nome}
                </Text>
              </Entrada>
            </Pressable>
          );
        })}
      </View>
      <View>
        <Text style={rotulo}>Título</Text>
        <TextInput
          accessibilityLabel="Título"
          style={campo}
          placeholder={valor.tipo === 'Prova' ? 'Ex. Prova de cálculo' : 'Ex. Entregar relatório'}
          placeholderTextColor={cores.textSecondary}
          value={valor.titulo}
          onChangeText={(titulo) => alterar({ ...valor, titulo })}
        />
      </View>
      <View>
        <Text style={rotulo}>Matéria</Text>
        <Pressable accessibilityRole="button" onPress={escolher} style={[campo, base.entre]}>
          <Text style={[base.tela, tipo.corpo, { color: cores.textPrimary }]}>
            {valor.materia || 'Selecionar matéria'}
          </Text>
          <Icone nome="baixo" tamanho={16} cor={cores.textSecondary} />
        </Pressable>
      </View>
      <View style={styles.linha}>
        <View style={styles.dia}>
          <Text style={rotulo}>Data</Text>
          <View style={[campo, styles.data]}>
            <Pressable
              accessibilityLabel="Dia anterior"
              accessibilityRole="button"
              style={base.acao}
              onPress={() => alterar({ ...valor, data: deslocar(valor.data, -1) })}
            >
              <Icone nome="anterior" tamanho={16} cor={cores.accent} />
            </Pressable>
            <Text style={[tipo.rotulo, { color: cores.textPrimary }]}>
              {dataLocal(valor.data).toLocaleDateString('pt-BR')}
            </Text>
            <Pressable
              accessibilityLabel="Próximo dia"
              accessibilityRole="button"
              style={base.acao}
              onPress={() => alterar({ ...valor, data: deslocar(valor.data, 1) })}
            >
              <Icone nome="proximo" tamanho={16} cor={cores.accent} />
            </Pressable>
          </View>
        </View>
        <View style={styles.hora}>
          <Text style={rotulo}>Hora opcional</Text>
          <TextInput
            accessibilityLabel="Hora opcional"
            keyboardType="number-pad"
            placeholder="HH:MM"
            placeholderTextColor={cores.textSecondary}
            style={campo}
            value={valor.hora}
            onChangeText={(texto) => {
              const hora = texto
                .replace(/\D/g, '')
                .slice(0, 4)
                .replace(/^(\d\d)(\d)/, '$1:$2');
              alterar({ ...valor, hora });
            }}
          />
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  rotulo: { ...tipo.rotulo, marginBottom: espaco.sm },
  campo: {
    ...tipo.corpo,
    padding: espaco.md,
    borderWidth: 1,
    borderRadius: raio.md,
    minHeight: 52,
  },
  tipos: { ...base.linha, padding: espaco.xs, borderRadius: raio.lg },
  opcao: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.md,
  },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: espaco.md },
  dia: { flexGrow: 2, flexBasis: 186 },
  hora: { flexGrow: 1, flexBasis: 104 },
  data: { ...base.entre, gap: 0, padding: 0 },
});
