# Types e contratos TypeScript

Tipos descrevem a estrutura esperada em tempo de desenvolvimento. Interfaces do frontend não substituem a validação Pydantic no backend. `import type` evita importar código que só existe para checagem de tipos.

## `types/viagem.ts`

| Tipo | Campos e finalidade |
|---|---|
| `EstiloViagem` | `beach`, `snow`, `urban`, `adventure`. |
| `Destino` | `id`, `city`, `country`, `airport`, `image`, `price`, `description`, `style`, `match`. |
| `ConexaoVoo` | `city`, `airport`, `minutes` (opcionais no servidor, normalizados como `null`). |
| `Voo` | `id`, `airline`, `code`, `connection`, `duration`, `departure`, `arrival`, `price`, `bags`, `rating`, `stops`, `stopCity`, `connections`, `durationMinutes`, `baggageWeightKg`, `handBaggageIncluded`, `departureAirport`, `arrivalAirport`. |
| `Hotel` | `id`, `name`, `rating`, `nightly`, `description`, `image`, `roomType`, `amenities`. |
| `Passeio` | `id`, `title`, `duration`, `description`, `price`. Inclui extras como traslado e seguro. |
| `Passageiro` | `name`, `passport`, `birth`, `email`. |
| `Viagem` | `origin`, `destination` (ID), `departure`, `returnDate`, `passengers`, `purpose`, `style`. |
| `Despesa` | `id`, `description`, `value`. |
| `ItemBagagem` | `id`, `label`, `done`. |
| `Perfil` | `name`, `email`, `phone`. |
| `MetodoPagamento` | `card`, `pix`, `boleto`. |

## `types/navegacao.tipos.ts`

`ItemMenu`: `id`, `rotulo`, `caminho`, `icone`, `caminhosRelacionados?`. `GrupoMenu`: `id`, `titulo`, `itens`. O tipo `LucideIcon` evita duplicar a implementação dos ícones.

## `services/contratos.ts`

- `DetalhesReserva`: viagem, catálogo, destino/voo/hotel escolhidos, passeios selecionados, passageiros, método, código, confirmação, noites, custos, condições de pagamento, total e valor a pagar.
- `ResumoReserva`: `bookingCode` (obrigatório), `destination`, `trip`, `payable`. É menor que `DetalhesReserva` e serve à tabela.
- `DadosFinanceiros`: `budget`, `expenses`.
- `CondicaoPagamento`: método, parcelas, subtotal, desconto, juros, valor a pagar, valor de cada parcela e da última.
- `Roteiro` e `AtividadeRoteiro`: destino, viagem, confirmação, código e atividades com início/fim opcionais (endpoint legado).
- `ServicoReserva`, `ServicoFinanceiro`, `ServicoListaBagagem`, `ServicoPerfil`, `ServicoCatalogo`, `Servicos`: interfaces que declaram operações assíncronas.

## `contexts/ReservaContext.ts`

- `AcoesReserva`: contrato de ações assíncronas de planejamento, com resultado booleano e callback de sucesso opcional nas operações que avançam de etapa.
- `EstadoReserva`: estende as ações com `reserva`, `carregando`, `salvando`, `erro` e `carregarReserva`.
- `EdicaoReserva` em `components/ReservaEmEdicao/ReservaEmEdicao.tsx`: ações e dados de uma reserva já carregada, sem `null`, consumidos pelos formulários e listas.

## Por que não utilizar `any`?

O tipo `ResumoReserva[]` permite que a tabela descubra os campos de cada registro e que o compilador rejeite, por exemplo, `r.codigo_reserva` (nome da API, não do modelo React). Campos que podem faltar usam `null` ou `?` explicitamente. As interfaces com sufixo `Api` em `mapeadores.ts` representam o JSON original em português.
