import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import type { PropsWithChildren } from 'react';
import { useTema } from '@/theme/TemaContext';
import { base } from './estilos';
export function AreaSegura({ children }: PropsWithChildren) {
  const { modoPreto, cores } = useTema();
  return (
    <SafeAreaView style={[base.tela, { backgroundColor: cores.fundo }]}>
      <StatusBar style={modoPreto ? 'light' : 'dark'} />
      {children}
    </SafeAreaView>
  );
}
