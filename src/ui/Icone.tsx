import { SvgXml } from 'react-native-svg';
import { vetores } from './vetores';
import { useTema } from '@/theme/TemaContext';
export type NomeIcone = keyof typeof vetores;
export function Icone({
  nome,
  tamanho = 20,
  cor,
}: {
  nome: NomeIcone;
  tamanho?: number;
  cor?: string;
}) {
  const { cores } = useTema();
  const xml =
    nome === 'marca' || nome === 'logo'
      ? vetores[nome]
          .replaceAll('{{accent}}', cores.accent)
          .replaceAll('{{contrast}}', cores.accentContrast)
      : vetores[nome];
  return <SvgXml xml={xml} width={tamanho} height={tamanho} color={cor ?? cores.textPrimary} />;
}
