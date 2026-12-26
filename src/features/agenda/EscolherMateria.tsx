import { useState } from 'react';
import { TextInput, FlatList, Text, Pressable, StyleSheet } from 'react-native';
import { tipo } from '@/theme/tipografia';
import { useTema } from '@/theme/TemaContext';
import { useSessao } from '../autenticacao/AuthContext';
function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}
export function EscolherMateria({
  atual,
  selecionar,
}: {
  atual: string;
  selecionar: (nome: string) => void;
}) {
  const { cores } = useTema();
  const { materias } = useSessao();
  const [busca, buscar] = useState('');
  const termo = normalizar(busca);
  return (
    <>
      <TextInput
        accessibilityLabel="Buscar matéria"
        style={[styles.busca, { color: cores.texto, backgroundColor: cores.fundo }]}
        value={busca}
        onChangeText={buscar}
        placeholder="Buscar matéria"
        placeholderTextColor={cores.secundario}
      />
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={materias.filter((m) => normalizar(m.nome).includes(termo))}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={[styles.item, { color: cores.secundario }]}>
            Nenhuma matéria encontrada.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="radio"
            aria-checked={item.nome === atual}
            onPress={() => selecionar(item.nome)}
            style={[styles.item, { borderColor: cores.linha }]}
          >
            <Text style={[tipo.rotulo, { color: item.nome === atual ? cores.ativo : cores.texto }]}>
              {item.nome === atual ? '✓  ' : ''}
              {item.nome}
            </Text>
          </Pressable>
        )}
      />
    </>
  );
}
const styles = StyleSheet.create({
  busca: { ...tipo.corpo, padding: 12, borderRadius: 14, marginVertical: 10 },
  item: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth },
});
