<h1 align="center">IFaltei</h1>
<p align="center"><strong>Saiba quanto ainda pode faltar, antes que seja tarde.</strong></p>
<p align="center">
  <a href="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml"><img alt="Qualidade do código" src="https://github.com/Carl0s33/IFaltei/actions/workflows/qualidade.yml/badge.svg"></a>
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-58-000020?logo=expo">
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React_Native-0.88-17242d?logo=react">
  <img alt="TypeScript estrito" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
</p>

O IFaltei ajuda estudantes do IFRN a acompanhar as faltas por disciplina e organizar provas e atividades. A barra de cada matéria mostra quantas faltas já foram usadas e quantas ainda restam.

> **Integração em validação.** Aplicativo independente do IFRN. A entrada usa a página oficial do SUAP e exige um backend configurado. Nunca informe a senha ao IFaltei.

## Telas

| Boas-vindas | Matérias | Agenda | Perfil |
|:---:|:---:|:---:|:---:|
| [![Boas-vindas com o logotipo do IFaltei e entrada pelo SUAP](docs/imagens/boas-vindas.png)](docs/imagens/boas-vindas.png) | [![Disciplinas com barras de faltas e filtros de situação](docs/imagens/materias.png)](docs/imagens/materias.png) | [![Calendário semanal com prova e atividade no dia 25](docs/imagens/agenda.png)](docs/imagens/agenda.png) | [![Dados de Ana Costa e preferências do perfil](docs/imagens/perfil.png)](docs/imagens/perfil.png) |

Capturas da versão de demonstração em 412 × 917, com dados fictícios. A versão integrada usa o período e a agenda da conta autenticada.

## Como executar

Use Node.js 24 ou 26, npm e Git. O servidor fica no repositório privado [IFaltei-Backend](https://github.com/Carl0s33/IFaltei-Backend). O app usa o backend Azure por padrão: `https://ifaltei-backend-dwd7bfaxakhrhxhr.mexicocentral-01.azurewebsites.net`. Para desenvolvimento local, configure `EXPO_PUBLIC_API_URL` em `.env.local` conforme [o exemplo](.env.example). Nunca coloque segredos OAuth em variáveis públicas.

```bash
git clone https://github.com/Carl0s33/IFaltei.git
cd IFaltei
npm ci
npm start
```

Pressione **w** para usar o navegador. A origem do frontend e o retorno OAuth precisam coincidir com o cadastro no SUAP. Para desenvolvimento local na Web, use `http://localhost:8081` e cadastre a URL de retorno exatamente como configurada no backend.

Para Android e iOS, use uma build de desenvolvimento com o esquema `ifaltei`, uma API HTTPS acessível pelo aparelho e um retorno cadastrado como `ifaltei://login`. O endereço localhost no aparelho aponta para o próprio celular.

## Fluxo de uso

1. Toque em **Entrar com SUAP**. A autorização ocorre no navegador com OAuth2 e PKCE.
2. O backend troca o código, identifica o estudante e consulta o boletim do período mais recente. O app recebe uma sessão temporária, mantida apenas em memória.
3. Em **Matérias**, filtre as disciplinas pelos avisos calculados no servidor.
4. Em **Agenda**, selecione uma data e use **Nova atividade**. Toque em um compromisso para editar, concluir, reabrir ou excluir. O servidor valida cada operação e mantém os registros por estudante.
5. Em **Perfil**, alterne o tema ou encerre a sessão. Sair limpa os dados em memória e mantém os compromissos no servidor. Os lembretes ainda não geram notificações no aparelho.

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
- [Temas](src/theme/cores.ts)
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

- Validar o login com o cadastro OAuth do IFRN e uma conta estudantil ativa.
- Validar a contagem de faltas e testar em aparelhos Android e iOS.
- Implementar notificações locais e estados de erro e indisponibilidade.

## Contribuição

Crie uma branch para a mudança, execute `npm run check` e descreva no pull request o comportamento alterado. Para mudanças visuais, inclua capturas com dados fictícios. Mantenha credenciais, arquivos de assinatura e dados acadêmicos reais fora do Git.

## Créditos

Proposta e design de **Carlos Eduardo Santos Vitor**. A interface usa Plus Jakarta Sans nos títulos e Inter nos textos. Os vetores foram exportados do design do IFaltei no Figma.
