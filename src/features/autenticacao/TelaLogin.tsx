import { CarregandoDados } from './CarregandoDados';
import { useAuth } from './AuthContext';
import { espaco, tipo, fontes } from '@/theme/design-system';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useLogin } from './useLogin';
import { useTema } from '@/theme/TemaContext';
import { Botao } from '@/ui/Botao';
import { AlternarTema } from '@/ui/AlternarTema';
import { Icone } from '@/ui/Icone';
export function TelaLogin() {
  const { cores } = useTema();
  const { entrar, erro, texto, carregando } = useLogin();
  const { carregandoDados } = useAuth();
  if (carregandoDados) return <CarregandoDados />;
  return (
    <ScrollView style={{ backgroundColor: cores.bg }} contentContainerStyle={styles.tela}>
      <View style={styles.tema}>
        <AlternarTema />
      </View>
      <View style={styles.centro}>
        <Icone nome="logo" tamanho={96} />
        <Text style={[styles.titulo, { color: cores.textPrimary }]}>IFaltei</Text>
        <Text style={[styles.slogan, { color: cores.textPrimary }]}>
          Saiba quanto ainda pode faltar, antes que seja tarde.
        </Text>
      </View>
      <View style={styles.rodape}>
        {erro.length > 0 && (
          <Text accessibilityRole="alert" style={[styles.aviso, { color: cores.danger }]}>
            {erro}
          </Text>
        )}
        <Botao carregando={carregando} texto={texto} aoPressionar={entrar} />
        <Text style={[styles.aviso, { color: cores.textSecondary }]}>
          Você digita a senha na página do SUAP. O app não tem acesso a ela.
        </Text>
        <Text style={[styles.institucional, { color: cores.textPrimary }]}>
          App não oficial do IFRN.
        </Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  tela: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 512,
    alignSelf: 'center',
    paddingTop: espaco.md,
    paddingHorizontal: espaco.xl,
    paddingBottom: espaco.lg,
  },
  tema: { alignSelf: 'flex-end' },
  centro: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: espaco.xxl,
  },
  titulo: {
    fontFamily: fontes.titulo,
    fontSize: 44,
    lineHeight: 52,
    letterSpacing: -2.64,
    marginTop: espaco.xl,
  },
  slogan: {
    fontFamily: fontes.media,
    fontSize: 20,
    lineHeight: 27.5,
    textAlign: 'center',
    maxWidth: 284,
    marginTop: espaco.md,
  },
  rodape: { paddingTop: espaco.lg, gap: espaco.lg },
  aviso: { ...tipo.legenda, textAlign: 'center', lineHeight: 22.75 },
  institucional: { ...tipo.legenda, fontFamily: fontes.seminegrito, textAlign: 'center' },
});
