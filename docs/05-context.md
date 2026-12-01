# Context — estado compartilhado

`AutenticacaoContext.ts` declara o contrato `EstadoAutenticacao` e a função `useAutenticacao()`. `AutenticacaoProvider.tsx` implementa esse contrato e envolve as rotas em App.tsx.

| Valor ou função | Responsabilidade |
|---|---|
| `autenticado` | Indica sessão ativa para os guards. |
| `mensagem` | Comunica expiração ou aviso de logout. |
| `entrando` | Indica operação de autenticação em andamento. |
| `entrar(email, senha)` | Delega login ao cliente HTTP. |
| `cadastrar(dados)` | Delega cadastro ao cliente HTTP. |
| `sair()` | Revoga a sessão e atualiza o estado. |

`useAutenticacao` usa `useContext` e lança erro se chamado fora do Provider. `iniciar` centraliza login e cadastro; a referência `operando` evita disparos simultâneos. `useEffect` registra e remove o listener de sessão expirada.

## ReservaContext — planejamento da viagem

O contexto representa **o planejamento atual do usuário**, não a coleção de reservas confirmadas. Ele é criado em `src/contexts/ReservaContext.ts`; `src/contexts/ReservaProvider.tsx` implementa o contrato e executa as operações por meio do serviço existente. Não foi criada uma segunda fonte de verdade: a API devolve o estado completo e o Provider o substitui por `setReserva`.

### Escopo do Provider

```text
HashRouter
└── AutenticacaoProvider
    └── RotasProtegidas
        └── LayoutPrincipal
            ├── Inicio
            ├── RotasPlanejamento
            │   └── ReservaProvider
            │       └── Outlet (key=pathname)
            │           ├── DadosViagem / Preferencias / Destinos
            │           ├── PesquisaVoos / CompararVoos
            │           ├── Hospedagem / Passeios
            │           └── ResumoReserva / Passageiros / Pagamento / Confirmacao
            ├── MeuRoteiro / DetalhesRoteiro / ControleFinanceiro
            └── MinhaConta
```

O `Outlet` do layout principal não usa mais `key={pathname}`. Essa chave foi transferida para o Outlet **interno** ao Provider: as páginas podem reinicializar seus formulários ao mudar de rota sem reinicializar o contexto. Em uma navegação normal entre as etapas, o GET `/reserva` não é repetido. Ao sair do grupo de rotas, o Provider desmonta e descarta seu estado em memória. Ao voltar, o planejamento é novamente consultado no backend. O logout desmonta as rotas protegidas. Como os tokens estão em memória, F5 exige novo login; depois disso, o planejamento persistido pode ser recuperado normalmente.

### Estados e operações

| Valor/função | Responsabilidade | Consumidor |
|---|---|---|
| `reserva` | `DetalhesReserva` ou `null` antes da consulta; inclui escolhas, cotação e confirmação. | Todas as etapas |
| `carregando` | Indica leitura inicial/reconsulta ou espera de gravação iniciada em outra etapa. | ReservaEmEdicao |
| `salvando` | Informa que existe uma gravação em andamento. | Botões e controles de seleção |
| `erro` | Mensagem de leitura ou gravação; não apaga o último estado recebido com sucesso. | ReservaEmEdicao |
| `carregarReserva()` | Solicita nova leitura com GET `/reserva`, por exemplo após uma falha. | ReservaEmEdicao |
| `iniciarReserva()` | Reinicia o rascunho; preserva reservas históricas. | DadosViagem |
| `atualizarViagem(dados, aoConcluir?)` | Persiste dados da viagem ou destino/estilo escolhidos. | DadosViagem, Destinos |
| `selecionarVoo(id)` | Persiste a oferta aérea escolhida. | PesquisaVoos, CompararVoos |
| `selecionarHotel(id)` | Persiste a hospedagem. | Hospedagem |
| `alternarPasseio(id)` | Inclui/remove passeio ou extra. | Passeios |
| `salvarPassageiros(passageiros, aoConcluir?)` | Persiste os dados dos passageiros. | Passageiros |
| `selecionarPagamento(metodo, parcelas)` | Solicita nova cotação de pagamento. | Pagamento |
| `confirmarReserva(aceitou, valorEsperado, aoConcluir?)` | Confirma a simulação; conserva o código e os dados para a etapa de confirmação. | Pagamento, Confirmacao (leitura) |

As ações de escrita retornam `Promise<boolean>`: `true` quando a operação foi concluída e incorporada ao estado; `false` quando bloqueada, falha ou quando o Provider já desmontou. O callback opcional `aoConcluir` serve para navegar após sucesso; o Provider só o chama se o usuário ainda estiver na etapa que iniciou a operação. A navegação é definida pela página, não pelo serviço.

### Fluxo de atualização

```text
PesquisaVoos → selecionarVoo(id) → ReservaProvider
    → servicos.reserva.selecionarVoo(id) → PUT /reserva/voo
    ← DetalhesReserva atualizado ← FastAPI
    → setReserva(dados) → componentes consumidores renderizam novamente
```

`executar` é uma função interna do Provider que centraliza o tratamento de erros, a atualização imutável do estado e a indicação de gravação. `operando` é uma referência para bloquear cliques simultâneos imediatamente; `rotaSalvando` identifica a etapa de origem. A nova etapa aguarda a gravação antes de montar seus formulários. As respostas tardias são ignoradas após a desmontagem, mas isso não cancela uma operação já recebida pelo backend.

`useEffect` carrega o planejamento quando o Provider é montado ou uma nova consulta é solicitada. A referência `consulta` reaproveita a mesma Promise na repetição de efeitos do StrictMode. `useLayoutEffect` atualiza as referências de montagem e rota após o commit, antes das próximas interações. Não foram adicionadas bibliotecas de estado ou novos hooks personalizados além de `useReserva()`.

### Consumo pelas páginas

`useReserva()` lê o contexto existente e lança erro se for utilizado fora do Provider. O componente `ReservaEmEdicao` usa esse hook para apresentar carregamento, erro e tentativa de recuperação. Ele não faz requisições, não mantém uma cópia do planejamento e repassa o contrato `EdicaoReserva` (reserva não nula + ações) às etapas pela função `children`. Exemplo do padrão utilizado:

```tsx
function ListaVoos({ reserva, salvando, selecionarVoo }: EdicaoReserva) {
  // Renderiza os voos e chama selecionarVoo(id) na interação.
}

export function PesquisaVoos() {
  return <ReservaEmEdicao>{dados => <ListaVoos {...dados} />}</ReservaEmEdicao>;
}
```

Não é necessário que todo estado entre no contexto. Campos ainda não submetidos, filtros de pesquisa, seleção provisória do estilo em Preferencias e aceite do pagamento continuam em `useState` local. O estilo inicial vem do rascunho, mas a mudança só é persistida ao selecionar um destino, como no fluxo anterior. A consulta ao catálogo permanece local em Destinos (GET `/destinos`), pois é um filtro de ofertas e não uma alteração do planejamento. Os valores oficiais são sempre calculados pelo backend. Não há sincronização automática entre abas; ao reentrar no fluxo ou solicitar uma nova leitura, o rascunho persistido é consultado.

## Reservas já confirmadas

Não foi criado um contexto global para escolher uma reserva histórica. MeuRoteiro consulta a lista no service; a URL contém o código, o componente de detalhe recebe esse valor por props e o serviço o envia ao backend. Financeiro usa o mesmo identificador. No checklist, `MeuRoteiro` guarda apenas a reserva selecionada em `useState`; o componente é montado com `key={codigo}`. Ao fechar o modal, ele é desmontado. Ao abrir outra reserva, carrega novos itens. Assim não se misturam os dados históricos com o planejamento em edição.
