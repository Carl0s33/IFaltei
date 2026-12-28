import { Skeleton } from './Skeleton';
import { raio, fontes } from '@/theme/design-system';
import { useState } from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
function fotoSuap(foto?: string | null) {
  if (!foto) return;
  try {
    const url = new URL(foto, 'https://suap.ifrn.edu.br/');
    if (url.origin === 'https://suap.ifrn.edu.br' && !url.username && !url.password)
      return url.href;
  } catch {
    return;
  }
}
export function Avatar({
  iniciais,
  foto,
  grande = false,
}: {
  iniciais: string;
  foto?: string | null;
  grande?: boolean;
}) {
  const uri = fotoSuap(foto);
  const [carregada, mostrar] = useState<string>();
  const [falha, definirFalha] = useState<string>();
  const { cores } = useTema();
  return (
    <View
      style={[styles.avatar, grande && styles.grande, { backgroundColor: cores.surfaceOverlay }]}
    >
      {uri && falha !== uri ? (
        <>
          {carregada !== uri && <Skeleton style={StyleSheet.absoluteFill} />}
          <Image
            onLoad={() => mostrar(uri)}
            accessibilityLabel="Foto do SUAP"
            source={{ uri }}
            onError={() => definirFalha(uri)}
            style={StyleSheet.absoluteFill}
          />
        </>
      ) : (
        <Text style={[styles.texto, { color: cores.accent, fontSize: grande ? 26 : 14 }]}>
          {iniciais}
        </Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  avatar: {
    overflow: 'hidden',
    width: 36,
    height: 36,
    borderRadius: raio.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grande: { width: 72, height: 72 },
  texto: { fontFamily: fontes.titulo },
});
