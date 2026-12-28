# Interface do IFaltei

A fonte de tokens é [design-system.ts](../src/theme/design-system.ts). Componentes leem `cores`, `sombra` e `reduzir` de `useTema()`. O tema IFaltei abre no modo escuro. Horizonte, Verde IF, SUAP e Gov.br oferecem versões clara e escura. Alto contraste usa fundo preto e ignora a escolha de luminosidade sem apagar a preferência anterior.

## Hierarquia

| Papel | Token ou componente | Quando usar |
| --- | --- | --- |
| Fundo | `bg` | Tela e plano atrás das superfícies |
| Superfície | `surface`, `surfaceElevated`, `surfaceOverlay` | Cartões, painéis sobrepostos e realce de toque |
| Texto | `textPrimary`, `textSecondary`, `textTertiary` | Informação principal, legenda e contexto auxiliar |
| Contorno | `borderSubtle`, `borderStrong` | Separação decorativa e limites necessários para identificar controles |
| Destaque | `accent`, `accentContrast` | Ação principal, seleção e conteúdo sobre o destaque |
| Seguro | `success` | Indicador de frequência dentro da faixa segura |
| Atenção | `warning` | Risco que exige acompanhamento, como a aproximação do limite de faltas |
| Limite | `danger` | Faixa crítica, erro ou confirmação de ação destrutiva |

A API define a situação da matéria. Use `Badge` com o nome da situação, sempre acompanhado de texto. Os fundos dos selos têm 16% de opacidade. O modo de alto contraste diferencia situações também pelo rótulo.

Use a escala `espaco` de 4, 8, 12, 16, 24 e 32. Em `raio`, use `sm` para elementos internos, `md` para controles, `lg` para cartões e `full` para selos e elementos circulares. As proporções do logotipo são próprias. Títulos e métricas usam Plus Jakarta Sans. O texto de leitura e as legendas usam Inter.

## Ações

| Variante de Botao | Uso |
| --- | --- |
| `primario` | Uma ação principal por contexto, como criar uma atividade |
| `secundario` | Alternativa visível, como concluir uma tarefa durante a edição |
| `ghost` | Navegação contextual, voltar ou cancelar |
| `destrutivo` | Modificador para exclusão ou limpeza. Mostre o efeito no texto da ação |

```tsx
<Botao texto="Salvar" icone="mais" carregando={salvando} aoPressionar={salvar} />
<Botao variante="secundario" texto="Concluir" aoPressionar={concluir} />
<Botao variante="ghost" texto="Cancelar" aoPressionar={fechar} />
```

Enquanto o pedido estiver em andamento, `carregando` bloqueia o toque e mostra o indicador dentro do botão. Use `Skeleton` enquanto o conteúdo ainda não chegou e `EstadoVazio` quando a consulta terminar sem resultados.

## Filtros

Use `Filtro` para selecionar uma opção por vez. Passe `opcoes`, `valor` e `selecionar`. Em Matérias, `marcador` associa a cor de status ao rótulo. Em Agenda, `contagem` mostra o total de cada grupo, inclusive zero. Mantenha o texto compreensível sem depender da cor, pois os pontos somem em telas estreitas.

## Composição e movimento

- `Cartao` aceita `aoPressionar` quando há destino. A elevação e a escala respondem ao toque.
- `BarraProgresso` recebe valor, total, cor semântica e rótulo acessível. Mantenha a contagem em texto ao lado.
- `Cabecalho` e `BarraAbas` ficam sobre a área rolável. Nas telas de abas, espalhe o retorno de `useRolagem()` em `FlatList` ou `ScrollView` e use `base.conteudo` para reservar o espaço das barras.
- `Entrada` recebe o índice de uma linha para escalonar os primeiros itens. `useTransicao` e `useToque` respeitam a preferência de movimento reduzido.
- Para alterar uma paleta, execute `npm run check`. Os testes de contraste calculam a luminância após a composição de camadas. Os limites para texto são 4,5 para as paletas comuns e 7 para Alto contraste. Controles e indicadores essenciais exigem pelo menos 3.

## Revisão

Confira Início, Matérias, Agenda, o editor e Perfil nos seis temas. Teste recorte de nomes, ampliação de fonte, foco por teclado, leitor de tela, redução de movimento e retorno do teclado virtual. A medição de contraste é uma parte da avaliação de acessibilidade. A validação nativa requer recompilar o app com `expo-blur` e `expo-linear-gradient`.
