import { useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { Abertura } from '@/ui/Abertura';
import { Slot } from 'expo-router';
import { ProvedorAuth } from '@/features/autenticacao/AuthContext';
import { useFonts } from 'expo-font';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';
import { ProvedorTema } from '@/theme/TemaContext';
import { AreaSegura } from '@/ui/AreaSegura';
void SplashScreen.preventAutoHideAsync().catch(() => undefined);
export default function Layout() {
  const [abertura, exibir] = useState(true);
  const [pronto, erro] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });
  if (!pronto && !erro) return null;
  return (
    <ProvedorTema>
      <AreaSegura>
        <ProvedorAuth>
          <Slot />
        </ProvedorAuth>
      </AreaSegura>
      {abertura && <Abertura concluir={exibir} />}
    </ProvedorTema>
  );
}
