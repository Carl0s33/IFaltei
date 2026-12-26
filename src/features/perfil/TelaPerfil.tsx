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
import { SeletorTema } from './SeletorTema';
import { OpcaoPerfil } from './OpcaoPerfil';
export function TelaPerfil() {
  const { cores, modoPreto, alternarTema, paleta, restaurar } = useTema();
  const { lembretes, alternarLembretes } = useAgenda();
  const [confirmando, confirmar] = useState(false);
  const bloco = [styles.bloco, { backgroundColor: cores.superficie, borderColor: cores.linha }];
  const secao = [styles.secao, { color: cores.texto }];
  const rotulo = [tipo.legenda, { color: cores.secundario }];
  const texto = [tipo.corpo, { color: cores.secundario }];
  const { estudante } = useSessao();
  const { sair } = useAuth();
  return (
    <ScrollView contentContainerStyle={base.conteudo}>
      <Text style={[tipo.titulo, { color: cores.texto }]}>Meu perfil</Text>
      <View style={styles.perfil}>
        <Avatar grande foto={estudante.foto} iniciais={estudante.iniciais} />
        <View style={base.tela}>
          <Text style={[tipo.subtitulo, { color: cores.texto }]}>{estudante.nome}</Text>
          <Text style={[tipo.legenda, { color: cores.secundario }]}>
            Matrícula {estudante.matricula}
          </Text>
        </View>
      </View>
      <Text style={secao}>Dados acadêmicos</Text>
      <View style={[bloco, styles.dados]}>
        <Text style={rotulo}>Curso</Text>
        <Text style={[tipo.forte, { color: cores.texto }]}>{estudante.curso}</Text>
        <View style={[styles.dupla, { borderColor: cores.linha }]}>
          <View style={base.tela}>
            <Text style={rotulo}>Campus</Text>
            <Text style={[tipo.rotulo, { color: cores.texto }]}>
              {estudante.campus || 'Não informado'}
            </Text>
          </View>
          <View style={[styles.periodo, { borderColor: cores.linha }]}>
            <Text style={rotulo}>Período letivo</Text>
            <Text style={[tipo.forte, { color: cores.texto }]}>{estudante.periodo}</Text>
          </View>
        </View>
      </View>
      <Text style={secao}>Preferências</Text>
      <View style={bloco}>
        <SeletorTema />
        {paleta !== 'contraste' && (
          <OpcaoPerfil
            divisor
            icone="lua"
            texto="Tema escuro"
            ativo={modoPreto}
            acionar={alternarTema}
          />
        )}
        <OpcaoPerfil
          divisor
          icone="lembrete"
          texto="Lembretes"
          ativo={lembretes}
          acionar={() => alternarLembretes(!lembretes)}
        />
      </View>
      <Text style={secao}>Conta</Text>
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
              restaurar();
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
  perfil: { ...base.linha, gap: 16, marginVertical: 20 },
  secao: { ...tipo.subtitulo, marginBottom: 10 },
  dados: { padding: 16, gap: 4 },
  dupla: { ...base.linha, borderTopWidth: 1, paddingTop: 14, marginTop: 10 },
  periodo: { paddingLeft: 16, borderLeftWidth: 1 },
  bloco: { borderWidth: 1, borderRadius: 20, marginBottom: 16 },
  aviso: { ...tipo.legenda, textAlign: 'center', marginTop: 16, lineHeight: 23, marginBottom: 20 },
});
