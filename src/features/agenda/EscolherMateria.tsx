import { EstadoVazio } from '@/ui/EstadoVazio';
import { espaco, raio, tipo } from '@/theme/design-system';
import { useState } from 'react';
import { TextInput, FlatList, Text, Pressable, StyleSheet } from 'react-native';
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
        style={[
          styles.busca,
          {
            color: cores.textPrimary,
            backgroundColor: cores.bg,
            borderColor: cores.borderStrong,
            borderWidth: 1,
          },
        ]}
        value={busca}
        onChangeText={buscar}
        placeholder="Buscar matéria"
        placeholderTextColor={cores.textSecondary}
      />
      <FlatList
        keyboardShouldPersistTaps="handled"
        data={materias.filter((m) => normalizar(m.nome).includes(termo))}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <EstadoVazio
            icone="materias"
            titulo="Nenhuma matéria encontrada"
            detalhe="Tente buscar por outra parte do nome."
          />
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="radio"
            aria-checked={item.nome === atual}
            onPress={() => selecionar(item.nome)}
            style={[styles.item, { borderColor: cores.borderSubtle }]}
          >
            <Text
              style={[
                tipo.rotulo,
                { color: item.nome === atual ? cores.accent : cores.textPrimary },
              ]}
            >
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
  busca: { ...tipo.corpo, padding: espaco.md, borderRadius: raio.md, marginVertical: espaco.sm },
  item: { paddingVertical: espaco.lg, borderBottomWidth: StyleSheet.hairlineWidth },
});
