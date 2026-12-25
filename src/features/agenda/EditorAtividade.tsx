import { useState } from 'react';
import {
  Modal,
  KeyboardAvoidingView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  Platform,
  StyleSheet,
} from 'react-native';
import { materias } from '@/mocks/materias';
import { tipo } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Botao } from '@/ui/Botao';
import { Filtro } from '@/ui/Filtro';
import { useAgenda } from './AgendaContext';
import { porExtenso, type Atividade } from './calendario';
type Props = { item: Atividade | 'nova'; data: string; fechar: () => void };
export function EditorAtividade({ item, data, fechar }: Props) {
  const { cores } = useTema();
  const { salvar, excluir } = useAgenda();
  const [valor, alterar] = useState<Atividade>(
    item === 'nova'
      ? {
          id: '',
          titulo: '',
          tipo: 'Atividade',
          data,
          hora: '',
          materia: materias[0].nome,
          feita: false,
        }
      : item,
  );
  const [erro, mostrarErro] = useState('');
  function confirmar() {
    if (!valor.titulo.trim()) return mostrarErro('Informe o título.');
    if (valor.hora && !/^([01]\d|2[0-3]):[0-5]\d$/.test(valor.hora))
      return mostrarErro('Informe a hora no formato HH:MM.');
    salvar({ ...valor, id: valor.id || String(Date.now()), titulo: valor.titulo.trim() });
    fechar();
  }
  const campo = [styles.campo, { color: cores.texto, borderColor: cores.linha }];
  return (
    <Modal transparent visible animationType="fade" onRequestClose={fechar}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.fundo}
      >
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.area}>
          <View style={[styles.painel, { backgroundColor: cores.superficie }]}>
            <View style={base.entre}>
              <Text style={[tipo.subtitulo, { color: cores.texto }]}>
                {item === 'nova' ? 'Nova atividade' : 'Editar compromisso'}
              </Text>
              <Pressable accessibilityRole="button" onPress={fechar} style={styles.acao}>
                <Text style={[tipo.rotulo, { color: cores.ciano }]}>Cancelar</Text>
              </Pressable>
            </View>
            <Text style={[tipo.corpo, { color: cores.texto }]}>{porExtenso(valor.data)}</Text>
            <TextInput
              accessibilityLabel="Título"
              placeholder="Título"
              placeholderTextColor={cores.secundario}
              style={campo}
              value={valor.titulo}
              onChangeText={(titulo) => alterar({ ...valor, titulo })}
            />
            <TextInput
              accessibilityLabel="Hora"
              placeholder="Hora opcional (HH:MM)"
              placeholderTextColor={cores.secundario}
              style={campo}
              value={valor.hora}
              maxLength={5}
              onChangeText={(hora) => alterar({ ...valor, hora })}
            />
            <View style={base.filtros}>
              {(['Prova', 'Atividade'] as const).map((tipo) => (
                <Filtro
                  key={tipo}
                  texto={tipo}
                  ativo={valor.tipo === tipo}
                  selecionar={() => alterar({ ...valor, tipo })}
                />
              ))}
            </View>
            <View style={base.filtros}>
              {materias.map(({ nome }) => (
                <Filtro
                  key={nome}
                  texto={nome}
                  ativo={valor.materia === nome}
                  selecionar={() => alterar({ ...valor, materia: nome })}
                />
              ))}
            </View>
            {erro && (
              <Text accessibilityRole="alert" style={[tipo.legenda, { color: cores.perigo }]}>
                {erro}
              </Text>
            )}
            <Botao texto="Salvar" aoPressionar={confirmar} />
            {item !== 'nova' && (
              <View style={base.entre}>
                <Pressable
                  style={styles.acao}
                  accessibilityRole="button"
                  onPress={() => {
                    salvar({ ...item, feita: !item.feita });
                    fechar();
                  }}
                >
                  <Text style={[tipo.rotulo, { color: cores.ciano }]}>
                    {item.feita ? 'Reabrir' : 'Concluir'}
                  </Text>
                </Pressable>
                <Pressable
                  style={styles.acao}
                  accessibilityRole="button"
                  onPress={() => {
                    excluir(item.id);
                    fechar();
                  }}
                >
                  <Text style={[tipo.rotulo, { color: cores.perigo }]}>Excluir</Text>
                </Pressable>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: '#0009' },
  area: { ...base.conteudo, flexGrow: 1, justifyContent: 'center', paddingVertical: 48 },
  painel: { padding: 16, borderRadius: 16, gap: 12 },
  campo: { ...tipo.corpo, borderWidth: 1, borderRadius: 8, padding: 12, minHeight: 48 },
  acao: { minHeight: 48, justifyContent: 'center' },
});
