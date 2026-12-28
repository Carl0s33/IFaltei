import { espaco, raio, tipo } from '@/theme/design-system';
import { useState } from 'react';
import {
  Pressable,
  Modal,
  KeyboardAvoidingView,
  ScrollView,
  View,
  Text,
  Platform,
  StyleSheet,
} from 'react-native';
import { useAuth, useSessao } from '../autenticacao/AuthContext';
import { ErroApi } from '@/integracoes/api';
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
  const { cores, reduzir } = useTema();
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
    <Modal transparent visible animationType={reduzir ? 'none' : 'slide'} onRequestClose={voltar}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.fundo, { backgroundColor: cores.scrim, paddingTop: top + espaco.lg }]}
      >
        <Pressable accessible={false} style={StyleSheet.absoluteFill} onPress={voltar} />
        <View
          style={[
            styles.painel,
            { backgroundColor: cores.surfaceElevated, paddingBottom: Math.max(bottom, espaco.lg) },
          ]}
        >
          <View style={[styles.alca, { backgroundColor: cores.borderSubtle }]} />
          <View style={base.entre}>
            <Text style={[tipo.subtitulo, { color: cores.textPrimary }]}>
              {escolhendo
                ? 'Selecionar matéria'
                : item === 'nova'
                  ? 'Nova atividade'
                  : 'Editar compromisso'}
            </Text>
            <Botao
              variante="ghost"
              texto={escolhendo ? 'Voltar' : 'Cancelar'}
              aoPressionar={voltar}
              desativado={ocupado}
            />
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
                <Text accessibilityRole="alert" style={[tipo.legenda, { color: cores.danger }]}>
                  {erro}
                </Text>
              )}
              <Botao
                carregando={ocupado}
                texto={item === 'nova' ? 'Criar atividade' : 'Salvar alterações'}
                aoPressionar={() => executar(() => salvar(valor))}
              />
              {item !== 'nova' && (
                <View style={base.entre}>
                  <Botao
                    variante="secundario"
                    desativado={ocupado}
                    texto={item.feita ? 'Reabrir' : 'Concluir'}
                    aoPressionar={() => executar(() => salvar({ ...item, feita: !item.feita }))}
                  />
                  <Botao
                    variante="ghost"
                    icone="apagar"
                    destrutivo
                    desativado={ocupado}
                    texto="Excluir"
                    aoPressionar={() => executar(() => excluir(item.id))}
                  />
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
  fundo: { flex: 1, justifyContent: 'flex-end' },
  painel: {
    alignSelf: 'center',
    maxHeight: '100%',
    width: '100%',
    maxWidth: 608,
    borderTopLeftRadius: raio.lg,
    borderTopRightRadius: raio.lg,
    paddingHorizontal: espaco.xl,
    paddingTop: espaco.sm,
  },
  alca: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: raio.full,
    marginBottom: espaco.xs,
  },
  area: { gap: espaco.xl, paddingTop: espaco.sm, paddingBottom: espaco.sm },
});
