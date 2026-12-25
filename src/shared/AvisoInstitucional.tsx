import { Text } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
export function AvisoInstitucional() {
  const { cores } = useTema();
  return (
    <Text style={[tipo.legenda, { color: cores.secundario }]}>
      App não oficial do IFRN. O SUAP é a fonte oficial.
    </Text>
  );
}
