import { Text, Pressable, TextInput, View, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Icone } from '@/ui/Icone';
import { deslocar, dataLocal, type Atividade } from './calendario';
type Props = { valor: Atividade; alterar: (valor: Atividade) => void; escolher: () => void };
export function CamposAtividade({ valor, alterar, escolher }: Props) {
  const { cores } = useTema();
  const rotulo = [styles.rotulo, { color: cores.secundario }];
  const campo = [
    styles.campo,
    { color: cores.texto, borderColor: cores.linha, backgroundColor: cores.fundo },
  ];
  return (
    <>
      <View style={[styles.tipos, { backgroundColor: cores.fundo }]}>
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
                  backgroundColor: cores.fundoSeguro,
                  borderColor: cores.ativo,
                  borderWidth: 1,
                },
              ]}
            >
              <Text style={[tipo.rotulo, { color: ativo ? cores.ativo : cores.secundario }]}>
                {nome}
              </Text>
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
          placeholderTextColor={cores.secundario}
          value={valor.titulo}
          onChangeText={(titulo) => alterar({ ...valor, titulo })}
        />
      </View>
      <View>
        <Text style={rotulo}>Matéria</Text>
        <Pressable accessibilityRole="button" onPress={escolher} style={[campo, base.entre]}>
          <Text style={[base.tela, tipo.corpo, { color: cores.texto }]}>
            {valor.materia || 'Selecionar matéria'}
          </Text>
          <Icone nome="baixo" tamanho={16} cor={cores.secundario} />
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
              <Icone nome="anterior" tamanho={16} cor={cores.ativo} />
            </Pressable>
            <Text style={[tipo.rotulo, { color: cores.texto }]}>
              {dataLocal(valor.data).toLocaleDateString('pt-BR')}
            </Text>
            <Pressable
              accessibilityLabel="Próximo dia"
              accessibilityRole="button"
              style={base.acao}
              onPress={() => alterar({ ...valor, data: deslocar(valor.data, 1) })}
            >
              <Icone nome="proximo" tamanho={16} cor={cores.ativo} />
            </Pressable>
          </View>
        </View>
        <View style={styles.hora}>
          <Text style={rotulo}>Hora opcional</Text>
          <TextInput
            accessibilityLabel="Hora opcional"
            keyboardType="number-pad"
            placeholder="HH:MM"
            placeholderTextColor={cores.secundario}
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
  rotulo: { ...tipo.rotulo, marginBottom: 6 },
  campo: { ...tipo.corpo, padding: 12, borderWidth: 1, borderRadius: 14, minHeight: 52 },
  tipos: { ...base.linha, padding: 4, borderRadius: 16 },
  opcao: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  dia: { flexGrow: 2, flexBasis: 186 },
  hora: { flexGrow: 1, flexBasis: 104 },
  data: { ...base.entre, gap: 0, padding: 0 },
});
