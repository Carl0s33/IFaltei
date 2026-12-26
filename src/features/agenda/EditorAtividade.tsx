import { useState } from 'react';
import {
  Modal,
  KeyboardAvoidingView,
  ScrollView,
  View,
  Text,
  Pressable,
  Platform,
  StyleSheet,
} from 'react-native';
import { useAuth, useSessao } from '../autenticacao/AuthContext';
import { ErroApi } from '@/integracoes/api';
import { tipo } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Botao } from '@/ui/Botao';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CamposAtividade } from './CamposAtividade';
import { EscolherMateria } from './EscolherMateria';
import { useAgenda } from './AgendaContext';
import { type Atividade } from './calendario';
type Props = { item: Atividade | 'nova'; data: string; fechar: () => void };
export function EditorAtividade({ item, data, fechar }: Props) {
  const { cores } = useTema();
  const { salvar, excluir } = useAgenda();
  const { materias } = useSessao();
  const { sair } = useAuth();
  const [ocupado, aguardar] = useState(false);
  const [valor, alterar] = useState<Atividade>(
    item === 'nova'
      ? {
          id: '',
          titulo: '',
          tipo: 'Atividade',
          data,
          hora: '',
          materia: materias[0]?.nome ?? '',
          feita: false,
        }
      : item,
  );
  const [erro, mostrarErro] = useState('');
  async function executar(acao: () => Promise<void>) {
    if (ocupado) return;
    aguardar(true);
    try {
      await acao();
      fechar();
    } catch (e) {
      if (e instanceof ErroApi && e.status === 401) return sair();
      mostrarErro(e instanceof ErroApi ? e.message : 'Falha ao atualizar a agenda.');
    } finally {
      aguardar(false);
    }
  }
  const [escolhendo, escolher] = useState(false);
  const { bottom, top } = useSafeAreaInsets();
  function voltar() {
    if (ocupado) return;
    if (escolhendo) escolher(false);
    else fechar();
  }
  return (
    <Modal transparent visible animationType="slide" onRequestClose={voltar}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.fundo, { paddingTop: top + 16 }]}
      >
        <Pressable accessible={false} style={StyleSheet.absoluteFill} onPress={voltar} />
        <View
          style={[
            styles.painel,
            { backgroundColor: cores.superficie, paddingBottom: Math.max(bottom, 16) },
          ]}
        >
          <View style={[styles.alca, { backgroundColor: cores.linha }]} />
          <View style={base.entre}>
            <Text style={[tipo.subtitulo, { color: cores.texto }]}>
              {escolhendo
                ? 'Selecionar matéria'
                : item === 'nova'
                  ? 'Nova atividade'
                  : 'Editar compromisso'}
            </Text>
            <Pressable accessibilityRole="button" onPress={voltar} style={styles.acao}>
              <Text style={[tipo.rotulo, { color: cores.ativo }]}>
                {escolhendo ? 'Voltar' : 'Cancelar'}
              </Text>
            </Pressable>
          </View>
          {escolhendo ? (
            <EscolherMateria
              atual={valor.materia}
              selecionar={(materia) => {
                alterar({ ...valor, materia });
                escolher(false);
              }}
            />
          ) : (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={styles.area}
              showsVerticalScrollIndicator={false}
            >
              <CamposAtividade valor={valor} alterar={alterar} escolher={() => escolher(true)} />
              {erro.length > 0 && (
                <Text accessibilityRole="alert" style={[tipo.legenda, { color: cores.perigo }]}>
                  {erro}
                </Text>
              )}
              <Botao
                texto={
                  ocupado ? 'Salvando…' : item === 'nova' ? 'Criar atividade' : 'Salvar alterações'
                }
                aoPressionar={() => executar(() => salvar(valor))}
              />
              {item !== 'nova' && (
                <View style={base.entre}>
                  <Pressable
                    style={styles.acao}
                    accessibilityRole="button"
                    onPress={() => executar(() => salvar({ ...item, feita: !item.feita }))}
                  >
                    <Text style={[tipo.rotulo, { color: cores.ciano }]}>
                      {item.feita ? 'Reabrir' : 'Concluir'}
                    </Text>
                  </Pressable>
                  <Pressable
                    style={styles.acao}
                    accessibilityRole="button"
                    onPress={() => executar(() => excluir(item.id))}
                  >
                    <Text style={[tipo.rotulo, { color: cores.perigo }]}>Excluir</Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: '#0009', justifyContent: 'flex-end' },
  painel: {
    alignSelf: 'center',
    maxHeight: '100%',
    width: '100%',
    maxWidth: 608,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  alca: { alignSelf: 'center', width: 40, height: 4, borderRadius: 4, marginBottom: 4 },
  area: { gap: 20, paddingTop: 10, paddingBottom: 8 },
  acao: { minHeight: 48, justifyContent: 'center' },
});
