<h1 align="center">IFaltei</h1>
<p align="center"><strong>Saiba quanto ainda pode faltar, antes que seja tarde.</strong></p>
<p align="center">
  <a href="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml"><img alt="Qualidade do código" src="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml/badge.svg"></a>
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-58-000020?logo=expo">
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React_Native-0.88-17242d?logo=react">
  <img alt="TypeScript estrito" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
</p>

O IFaltei ajuda estudantes do IFRN a acompanhar notas e faltas por disciplina e organizar provas e atividades. A barra de cada matéria mostra quantas faltas já foram usadas e quantas ainda restam.

> **Integração em validação.** Aplicativo independente do IFRN. A entrada usa a página oficial do SUAP e exige um backend configurado. Nunca informe a senha ao IFaltei.

## Telas

| Abertura | Matérias | Agenda | Perfil |
|:---:|:---:|:---:|:---:|
| [![Animação de abertura do IFaltei](docs/imagens/abertura.png)](docs/imagens/abertura.png) | [![Disciplinas com barras de faltas e filtros de situação](docs/imagens/materias.png)](docs/imagens/materias.png) | [![Calendário mensal com prova e atividade](docs/imagens/agenda.png)](docs/imagens/agenda.png) | [![Dados de Ana Costa e preferências do perfil](docs/imagens/perfil.png)](docs/imagens/perfil.png) |

Capturas da prévia web em 390 × 844, com dados fictícios. A abertura revela as três barras em sequência e depois o nome IFaltei. A animação respeita a preferência por movimento reduzido. A versão integrada usa o período e a agenda da conta autenticada.

## Como executar

Use Node.js 24 ou 26, npm e Git. O servidor fica no repositório privado [IFaltei-Backend](https://github.com/Carl0s33/IFaltei-Backend). O app usa o backend Azure por padrão: `https://ifaltei-backend-dwd7bfaxakhrhxhr.mexicocentral-01.azurewebsites.net`. Para desenvolvimento local, configure `EXPO_PUBLIC_API_URL` em `.env.local` conforme [o exemplo](.env.example). Nunca coloque segredos OAuth em variáveis públicas.

```bash
git clone https://github.com/Carl0s33/IFaltei.git
cd IFaltei
npm ci
npm start
```

Pressione **w** para usar o navegador. A origem do frontend e o retorno OAuth precisam coincidir com o cadastro no SUAP. Para desenvolvimento local na Web, use `http://localhost:8081` e cadastre a URL de retorno exatamente como configurada no backend.

Para Android e iOS, use uma build própria com o esquema `ifaltei`. Cadastre no SUAP a URL HTTPS do backend terminada em `/auth/retorno`. Após a autorização, o navegador abre `ifaltei://login` com um código temporário. O Expo Go não registra o esquema do app. O identificador público `EXPO_PUBLIC_SUAP_CLIENT_ID` é opcional e permite iniciar o acesso durante a inicialização da API.

No Android, instale o SDK e o JDK 21. Execute `npx expo run:android` para gerar o projeto nativo e testar no dispositivo. Após alterações nos plugins do Expo, atualize os recursos com `npx expo prebuild --platform android`. Para compilar localmente no Windows, entre em `android` e execute `.\gradlew.bat assembleRelease`. Use uma chave própria protegida para distribuição.

## Fluxo de uso

1. Toque em **Entrar com SUAP**. A autorização ocorre no navegador com OAuth2 e PKCE.
2. O backend troca o código, identifica o estudante e consulta o boletim do período mais recente. O app recebe uma sessão temporária, mantida apenas em memória.
3. Em **Matérias**, filtre as disciplinas pelos avisos calculados no servidor.
4. Em **Agenda**, navegue pelos meses, alterne para **Ver semana** ou toque em **Hoje**. Toque em uma data para filtrar e novamente para desfazer. Use **Nova atividade** para registrar uma prova ou tarefa. Toque em um compromisso para editar, concluir, reabrir ou excluir. O servidor valida cada operação e mantém os registros por estudante.
5. Em **Perfil**, consulte a foto e o vínculo do SUAP. Escolha entre seis temas em **Preferências**. A aparência é salva no aparelho. Sair limpa os dados em memória e mantém os compromissos no servidor. Os lembretes ainda não geram notificações no aparelho.

## Quanto falta para média 60

O backend estima a nota inteira necessária para a média regular de acordo com os [arts. 334 e 335 da Organização Didática do IFRN](https://portal.ifrn.edu.br/documents/24847/Oganizacao_Didatica_2025_-_Resolucao_110-2025-bb9449652e4a42fc9c08a05ef2899faa_8t1caI0.pdf#page=70). Em duas etapas, os pesos são 2 e 3. Em quatro, são 2, 2, 3 e 3. Com 80 na primeira etapa semestral, a meta na segunda é 47. Se houver mais de uma etapa em aberto, a estimativa considera a mesma nota em todas elas.

A meta não inclui a avaliação final. A frequência também conta para aprovação. Confira sempre o resultado oficial no SUAP.

## Como as faltas são calculadas

O servidor estima o limite com 25% da carga horária, arredondando para baixo. Cada quadradinho representa uma falta permitida. A API informa a quantidade restante e o status.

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
│   ├── autenticacao/   OAuth2 e sessão do IFaltei
│   ├── inicio/         Resumo de alertas e pendências
│   ├── materias/       Filtros e barras de faltas
│   ├── agenda/         Calendário e edição de compromissos
│   ├── perfil/         Dados do estudante e preferências
│   └── navegacao/      Cabeçalho e abas
├── ui/              Componentes visuais e vetores locais
├── shared/          Aviso institucional
├── theme/           Paletas, tipografia, medidas e provedor de tema
└── integracoes/     Cliente HTTP da API IFaltei
```

As rotas encaminham para telas organizadas por domínio. Os componentes usam StyleSheet e Flexbox. Matérias e Agenda usam FlatList. A seleção dos filtros fica na própria tela. O contexto da agenda compartilha os compromissos com Início, Perfil e o cabeçalho.

- [Cliente HTTP](src/integracoes/api.ts)
- [Calendário](src/features/agenda/calendario.ts)
- [Guia do design system](docs/design-system.md) e [tokens dos temas](src/theme/design-system.ts)
- [Autenticação](src/features/autenticacao/useLogin.ts)

## Qualidade

| Comando | Finalidade |
| --- | --- |
| `npm run check` | Verificar tipos, lint, formatação e testes |
| `npm run typecheck` | Conferir TypeScript em modo estrito |
| `npm run lint` | Executar ESLint |
| `npm run format` | Formatar os arquivos de src com Prettier |
| `npm test` | Testar as transições do calendário |
| `npx expo export --platform all` | Gerar bundles de produção para Android, iOS e Web |

O [GitHub Actions](.github/workflows/qualidade.yml) executa `npm run check` em pushes e pull requests. A exportação gera bundles JavaScript e recursos, sem produzir um APK ou IPA assinado.

## Próximas etapas

- Validar o retorno móvel em iOS e ampliar os testes com diferentes modalidades de curso.
- Validar a contagem de faltas e testar em aparelhos Android e iOS.
- Implementar notificações locais e estados de erro e indisponibilidade.

## Contribuição

Crie uma branch de funcionalidade a partir de `develop`, execute `npm run check` e descreva no pull request o comportamento alterado. Integre primeiro em `develop` e abra um PR de publicação para `main` após as verificações. Para mudanças visuais, inclua capturas com dados fictícios. Mantenha credenciais, arquivos de assinatura e dados acadêmicos reais fora do Git.

## Créditos

Proposta e design de **Carlos Eduardo Santos Vitor**. A interface usa Plus Jakarta Sans nos títulos e Inter nos textos. Os vetores foram exportados do design do IFaltei no Figma.
