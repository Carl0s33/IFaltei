import { espaco, estados, tipo } from '@/theme/design-system';
import { Icone } from '@/ui/Icone';
import { Cartao } from '@/ui/Cartao';
import { View, Text, StyleSheet } from 'react-native';
import { base } from '@/ui/estilos';
import { useTema } from '@/theme/TemaContext';
import { BarraProgresso } from '@/ui/BarraProgresso';
import { Badge } from '@/ui/Badge';

import { NotasMateria } from './NotasMateria';
import type { Materia } from './materias.types';
export function CardMateria({ materia }: { materia: Materia }) {
  const { cores } = useTema();
  const { restantes, situacao } = materia;
  const { limite, registradas, nome } = materia;

  const estado = estados[situacao];
  const texto = { color: cores.textPrimary };
  return (
    <Cartao style={[styles.card, { borderColor: cores[estado.borda] }]}>
      <View style={base.entre}>
        <Text style={[tipo.tituloCartao, base.tela, texto]}>{nome}</Text>
        <Badge estado={situacao} />
      </View>
      <View style={styles.contagem}>
        <View style={styles.saldo} accessible>
          <Text style={[tipo.metrica, texto]}>{restantes}</Text>
          <Text style={[tipo.detalhe, base.tela, { color: cores.textSecondary }]}>
            {restantes === 1 ? 'falta restante' : 'faltas restantes'}
          </Text>
        </View>
        <Text style={[tipo.detalhe, { color: cores.textSecondary }]}>
          {registradas}/{limite} usadas
        </Text>
      </View>
      <BarraProgresso
        rotulo="Faltas usadas"
        valor={registradas}
        total={limite}
        cor={cores[estado.cor]}
      />
      <NotasMateria notas={materia.notas} media={materia.media} />
      {materia.metaNota ? (
        <View style={[styles.meta, { borderColor: cores.borderSubtle }]}>
          <Icone nome="meta" tamanho={17} cor={cores.textSecondary} />
          <Text style={[tipo.detalhe, base.tela, { color: cores.textSecondary }]}>
            {materia.metaNota}
          </Text>
        </View>
      ) : null}
    </Cartao>
  );
}
const styles = StyleSheet.create({
  meta: {
    ...base.linha,
    marginTop: espaco.md,
    paddingTop: espaco.md,
    borderTopWidth: 1,
  },
  card: {
    padding: espaco.lg,
  },

  saldo: { flex: 1, flexDirection: 'row', alignItems: 'baseline', gap: espaco.sm },
  contagem: { ...base.entre, alignItems: 'baseline', marginTop: espaco.sm, minHeight: 38 },
});
