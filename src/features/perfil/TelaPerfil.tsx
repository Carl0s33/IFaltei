import { useRolagem } from '@/ui/Rolagem';
import { Entrada } from '@/ui/Entrada';
import { espaco, tipo } from '@/theme/design-system';
import { Cartao } from '@/ui/Cartao';
import { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useTema } from '@/theme/TemaContext';
import { base } from '@/ui/estilos';
import { Avatar } from '@/ui/Avatar';
import { Botao } from '@/ui/Botao';
import { AvisoInstitucional } from '@/shared/AvisoInstitucional';
import { useAuth, useSessao } from '../autenticacao/AuthContext';
import { useAgenda } from '../agenda/AgendaContext';
import { SeletorTema } from './SeletorTema';
import { OpcaoPerfil } from './OpcaoPerfil';
export function TelaPerfil() {
  const rolagem = useRolagem();
  const { cores, modoPreto, alternarTema, paleta, restaurar } = useTema();
  const { lembretes, alternarLembretes } = useAgenda();
  const [confirmando, confirmar] = useState(false);
  const secao = [styles.secao, { color: cores.textPrimary }];
  const rotulo = [tipo.legenda, { color: cores.textSecondary }];
  const texto = [tipo.corpo, { color: cores.textSecondary }];
  const { estudante } = useSessao();
  const { sair } = useAuth();
  return (
    <ScrollView {...rolagem} contentContainerStyle={base.conteudo}>
      <Text style={[tipo.titulo, { color: cores.textPrimary }]}>Meu perfil</Text>
      <View style={styles.perfil}>
        <Avatar grande foto={estudante.foto} iniciais={estudante.iniciais} />
        <View style={base.tela}>
          <Text style={[tipo.subtitulo, { color: cores.textPrimary }]}>{estudante.nome}</Text>
          <Text style={[tipo.legenda, { color: cores.textSecondary }]}>
            Matrícula {estudante.matricula}
          </Text>
        </View>
      </View>
      <Text style={secao}>Dados acadêmicos</Text>
      <Cartao style={[styles.bloco, styles.dados]}>
        <Text style={rotulo}>Curso</Text>
        <Text style={[tipo.forte, { color: cores.textPrimary }]}>{estudante.curso}</Text>
        <View style={[styles.dupla, { borderColor: cores.borderSubtle }]}>
          <View style={base.tela}>
            <Text style={rotulo}>Campus</Text>
            <Text style={[tipo.rotulo, { color: cores.textPrimary }]}>
              {estudante.campus || 'Não informado'}
            </Text>
          </View>
          <View style={[styles.periodo, { borderColor: cores.borderSubtle }]}>
            <Text style={rotulo}>Período letivo</Text>
            <Text style={[tipo.forte, { color: cores.textPrimary }]}>{estudante.periodo}</Text>
          </View>
        </View>
      </Cartao>
      <Text style={secao}>Preferências</Text>
      <Cartao style={styles.bloco}>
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
      </Cartao>
      <Text style={secao}>Conta</Text>
      <Cartao style={styles.bloco}>
        <OpcaoPerfil icone="sair" texto="Sair da conta" acionar={sair} />
        <OpcaoPerfil
          divisor
          destrutivo
          icone="apagar"
          texto="Apagar dados do aparelho"
          acionar={() => confirmar(true)}
        />
      </Cartao>
      {confirmando && (
        <Entrada style={base.bloco}>
          <Text style={texto}>
            Limpar a sessão deste aparelho e sair? A agenda continuará no servidor.
          </Text>
          <Botao
            destrutivo
            texto="Apagar e sair"
            aoPressionar={() => {
              restaurar();
              sair();
            }}
          />
          <Botao variante="secundario" texto="Cancelar" aoPressionar={() => confirmar(false)} />
        </Entrada>
      )}
      <Text style={[styles.aviso, { color: cores.textSecondary }]}>
        Seus compromissos ficam na sua conta do IFaltei.
      </Text>
      <AvisoInstitucional />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  perfil: { ...base.linha, gap: espaco.lg, marginVertical: espaco.xl },
  secao: { ...tipo.subtitulo, marginBottom: espaco.sm },
  dados: { padding: espaco.lg, gap: espaco.xs },
  dupla: { ...base.linha, borderTopWidth: 1, paddingTop: espaco.md, marginTop: espaco.sm },
  periodo: { paddingLeft: espaco.lg, borderLeftWidth: 1 },
  bloco: { marginBottom: espaco.xl },
  aviso: {
    ...tipo.legenda,
    textAlign: 'center',
    marginTop: espaco.lg,
    lineHeight: 23,
    marginBottom: espaco.xl,
  },
});
