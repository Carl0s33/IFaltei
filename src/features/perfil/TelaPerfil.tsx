import { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { tipo } from '@/theme/tipografia';
import { base } from '@/ui/estilos';
import { Avatar } from '@/ui/Avatar';
import { Botao } from '@/ui/Botao';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useAuth, useSessao } from '../autenticacao/AuthContext';
import { useAgenda } from '../agenda/AgendaContext';
import { OpcaoPerfil } from './OpcaoPerfil';
export function TelaPerfil() {
  const { cores, modoPreto, alternarTema } = useTema();
  const { lembretes, alternarLembretes } = useAgenda();
  const [confirmando, confirmar] = useState(false);
  const bloco = [styles.bloco, { backgroundColor: cores.superficie, borderColor: cores.linha }];
  const texto = [tipo.corpo, { color: cores.secundario }];
  const { estudante } = useSessao();
  const { sair } = useAuth();
  return (
    <ScrollView contentContainerStyle={base.conteudo}>
      <View style={styles.perfil}>
        <Avatar grande iniciais={estudante.iniciais} />
        <Text style={[styles.nome, { color: cores.texto }]}>{estudante.nome}</Text>
        <Text style={texto}>{estudante.curso}</Text>
        <Text style={texto}>Campus {estudante.campus || 'não informado'}</Text>
        <Text style={texto}>Período {estudante.periodo}</Text>
        <Text style={texto}>Matrícula {estudante.matricula}</Text>
      </View>
      <View style={bloco}>
        <OpcaoPerfil icone="lua" texto="Modo preto" ativo={modoPreto} acionar={alternarTema} />
        <OpcaoPerfil
          divisor
          icone="lembrete"
          texto="Lembretes"
          ativo={lembretes}
          acionar={() => alternarLembretes(!lembretes)}
        />
      </View>
      <View style={bloco}>
        <OpcaoPerfil icone="sair" texto="Sair da conta" acionar={sair} />
        <OpcaoPerfil
          divisor
          perigo
          icone="apagar"
          texto="Apagar dados do aparelho"
          acionar={() => confirmar(true)}
        />
      </View>
      {confirmando && (
        <View style={base.bloco}>
          <Text style={texto}>
            Limpar a sessão deste aparelho e sair? A agenda continuará no servidor.
          </Text>
          <Botao
            texto="Apagar e sair"
            aoPressionar={() => {
              if (!modoPreto) alternarTema();
              sair();
            }}
          />
          <Botao texto="Cancelar" aoPressionar={() => confirmar(false)} />
        </View>
      )}
      <Text style={[styles.aviso, { color: cores.secundario }]}>
        Seus compromissos ficam na sua conta do IFaltei.
      </Text>
      <AvisoInstitucional />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  perfil: { alignItems: 'center', marginTop: 8, marginBottom: 32 },
  nome: { ...tipo.titulo, marginTop: 16, marginBottom: 4 },
  bloco: { borderWidth: 1, borderRadius: 20, marginBottom: 16 },
  aviso: { ...tipo.legenda, textAlign: 'center', marginTop: 16, lineHeight: 23, marginBottom: 20 },
});
