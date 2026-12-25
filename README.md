<h1 align="center">IFaltei</h1>
<p align="center"><strong>Saiba quanto ainda pode faltar, antes que seja tarde.</strong></p>
<p align="center">
  <a href="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml"><img alt="Qualidade do código" src="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml/badge.svg"></a>
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-58-000020?logo=expo">
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React_Native-0.88-17242d?logo=react">
  <img alt="TypeScript estrito" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
</p>

O IFaltei ajuda estudantes do IFRN a acompanhar as faltas por disciplina e organizar provas e atividades. A barra de cada matéria mostra quantas faltas já foram usadas e quantas ainda restam.

> **Demonstração com dados fictícios.** O IFaltei é independente do IFRN. O SUAP continua sendo a fonte oficial. O botão de entrada abre a demonstração local, sem solicitar senha ou acessar uma conta.

## Telas

| Boas-vindas | Matérias | Agenda | Perfil |
|:---:|:---:|:---:|:---:|
| [![Boas-vindas com o logotipo do IFaltei e entrada pelo SUAP](docs/imagens/boas-vindas.png)](docs/imagens/boas-vindas.png) | [![Disciplinas com barras de faltas e filtros de situação](docs/imagens/materias.png)](docs/imagens/materias.png) | [![Calendário semanal com prova e atividade no dia 25](docs/imagens/agenda.png)](docs/imagens/agenda.png) | [![Dados de Ana Costa e preferências do perfil](docs/imagens/perfil.png)](docs/imagens/perfil.png) |

Capturas do aplicativo no Expo Web em 412 × 917. Clique em uma tela para ampliá-la.

## Como executar

Use Node.js 24 ou 26, npm e Git. A demonstração funciona sem servidor próprio, chaves ou arquivo de ambiente.

```bash
git clone https://github.com/Carl0s33/IFaltei.git
cd IFaltei
npm ci
npm start
```

No terminal do Expo, pressione **w** para abrir no navegador, **a** para Android ou **i** para o simulador de iOS no macOS. Para testar em um aparelho, use uma versão do Expo Go compatível com o SDK 58 e leia o QR code do terminal.

## Roteiro da demonstração

1. Toque em **Entrar com SUAP** para abrir o boletim fictício de Ana Costa no período 2026.2.
2. Em **Matérias**, escolha **Limite** para ver Redes de Computadores. Volte a **Todas** para comparar as quatro disciplinas.
3. Em **Agenda**, toque novamente no dia selecionado para exibir a semana inteira. As setas mudam de semana. Toque no mês para escolher outro mês.
4. Selecione um dia e use **Nova atividade**. Escolha prova ou atividade, informe o título, a disciplina e, se quiser, a hora. Toque em um compromisso para editar, concluir, reabrir ou excluir.
5. Em **Perfil**, alterne o tema e os lembretes. O sino abre a agenda e o indicador mostra pendências quando os lembretes estão ativos.
6. Em **Início**, consulte as matérias em alerta e a quantidade de compromissos pendentes.

A data de referência é **25 de dezembro de 2026**, para reproduzir o calendário do design. Os compromissos ficam em memória durante a sessão. Sair da conta ou recarregar restaura os exemplos. O controle de lembretes ainda não agenda notificações no dispositivo.

## Como as faltas são calculadas

As disciplinas de exemplo já têm um limite definido. Cada quadradinho representa uma falta permitida. A quantidade restante é a diferença entre o limite e as faltas registradas, com mínimo de zero.

| Situação | Percentual do limite usado | Exemplo |
| --- | --- | --- |
| Seguro | Até 50% | Programação II usa 6 de 20 e restam 14 |
| Atenção | Acima de 50% e abaixo de 85% | Matemática III usa 14 de 20 e restam 6 |
| Limite | A partir de 85% | Redes de Computadores usa 13 de 15 e restam 2 |

Essas faixas são avisos do aplicativo. A hipótese de 25% da carga horária precisa ser confirmada no regulamento do curso, inclusive quanto à unidade de contagem e ao arredondamento. Consulte o SUAP antes de decidir faltar.

## Organização do código

```text
src/
├── app/             Rotas e layouts do Expo Router
├── features/
│   ├── autenticacao/   Entrada simulada
│   ├── inicio/         Resumo de alertas e pendências
│   ├── materias/       Filtros, barras e cálculo de faltas
│   ├── agenda/         Calendário e edição de compromissos
│   ├── perfil/         Dados do estudante e preferências
│   └── navegacao/      Cabeçalho e abas
├── ui/              Componentes visuais e vetores locais
├── shared/          Aviso institucional
├── theme/           Paletas, tipografia, medidas e provedor de tema
└── mocks/           Estudante, disciplinas e compromissos fictícios
```

As rotas encaminham para telas organizadas por domínio. Os componentes usam StyleSheet e Flexbox. Matérias e Agenda usam FlatList. A seleção dos filtros fica na própria tela. O contexto da agenda compartilha os compromissos com Início, Perfil e o cabeçalho.

- [Cálculo de faltas](src/features/materias/calculoFaltas.ts)
- [Calendário](src/features/agenda/calendario.ts)
- [Temas](src/theme/cores.ts)
- [Dados de demonstração](src/mocks)

## Qualidade

| Comando | Finalidade |
| --- | --- |
| `npm run check` | Verificar tipos, lint, formatação e testes |
| `npm run typecheck` | Conferir TypeScript em modo estrito |
| `npm run lint` | Executar ESLint |
| `npm run format` | Formatar os arquivos de src com Prettier |
| `npm test` | Testar as faixas de faltas e as transições do calendário |
| `npx expo export --platform all` | Gerar bundles de produção para Android, iOS e Web |

O [GitHub Actions](.github/workflows/qualidade.yml) executa `npm run check` em pushes e pull requests. A exportação gera bundles JavaScript e recursos, sem produzir um APK ou IPA assinado.

## Próximas etapas

- Validar os contratos da API do SUAP e o fluxo de autenticação institucional.
- Separar cliente HTTP e conversão de dados em `integracoes/suap/`.
- Implementar persistência local, armazenamento seguro de tokens e limpeza por usuário.
- Validar a contagem de faltas e testar em aparelhos Android e iOS.
- Implementar notificações locais e estados de erro e indisponibilidade.

## Contribuição

Crie uma branch para a mudança, execute `npm run check` e descreva no pull request o comportamento alterado. Para mudanças visuais, inclua capturas com dados fictícios. Mantenha credenciais, arquivos de assinatura e dados acadêmicos reais fora do Git.

## Créditos

Proposta e design de **Carlos Eduardo Santos Vitor**. A interface usa Plus Jakarta Sans nos títulos e Inter nos textos. Os vetores foram exportados do design do IFaltei no Figma.
