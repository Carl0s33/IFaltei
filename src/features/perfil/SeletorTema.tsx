import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { coresDaPaleta, nomes, opcoes } from '@/theme/paletas';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
export function SeletorTema() {
  const { cores, paleta, escura, selecionar } = useTema();
  return (
    <View style={styles.area}>
      <View style={base.entre}>
        <Text style={[tipo.forte, { color: cores.texto }]}>Aparência</Text>
        <Text style={[tipo.legenda, { color: cores.ativo }]}>{nomes[paleta]}</Text>
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Tema do aplicativo"
        style={styles.grade}
      >
        {opcoes.map((id) => {
          const amostra = coresDaPaleta(id, escura);
          const ativo = paleta === id;
          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              accessibilityLabel={nomes[id]}
              aria-checked={ativo}
              onPress={() => selecionar(id)}
              style={[
                styles.item,
                { backgroundColor: amostra.fundo, borderColor: ativo ? cores.ativo : cores.linha },
                ativo && styles.selecionado,
              ]}
            >
              <View style={base.linha}>
                <View style={[styles.ponto, { backgroundColor: amostra.primaria }]}>
                  <Text style={[tipo.rotulo, { color: amostra.sobrePrimaria }]}>
                    {ativo ? '✓' : ''}
                  </Text>
                </View>
                <View style={base.tela}>
                  <View style={[styles.traco, { backgroundColor: amostra.texto }]} />
                  <View
                    style={[styles.traco, styles.curto, { backgroundColor: amostra.primaria }]}
                  />
                </View>
              </View>
              <Text style={[tipo.rotulo, { color: amostra.texto }]}>{nomes[id]}</Text>
            </Pressable>
          );
        })}
      </View>
      {paleta === 'contraste' && (
        <Text style={[tipo.legenda, { color: cores.texto }]}>
          O alto contraste usa fundo preto. Escolha outro tema para voltar ao modo claro ou escuro.
        </Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  area: { padding: 16, gap: 12 },
  grade: { ...base.filtros, gap: 10 },
  item: { flexBasis: '45%', flexGrow: 1, gap: 8, borderRadius: 14, borderWidth: 1, padding: 12 },
  selecionado: { borderWidth: 2, padding: 11 },
  ponto: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  traco: { height: 5, borderRadius: 4, width: '80%' },
  curto: { width: '50%', marginTop: 5 },
});
