import { tipo } from '@/theme/design-system';
import { Text } from 'react-native';
import { useTema } from '@/theme/TemaContext';
export function AvisoInstitucional() {
  const { cores } = useTema();
  return (
    <Text style={[tipo.legenda, { color: cores.textSecondary }]}>
      App não oficial do IFRN. O SUAP é a fonte oficial.
    </Text>
  );
}
