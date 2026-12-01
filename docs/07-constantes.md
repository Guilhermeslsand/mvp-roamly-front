# Constantes — configuração da navegação

`constantes/navegacao.ts` centraliza `caminhos`, `GRUPOS_NAVEGACAO` e `itensNavegacao`. O objeto `caminhos` evita repetir strings em vários componentes. `roteiroReserva(codigo)` e `financeiroReserva(codigo)` codificam o parâmetro para gerar URLs seguras.

| Grupo | Rotas |
|---|---|
| Planejamento | `/`, `/trip`, `/preferences`, `/destinations` |
| Pesquisa e seleção | `/flights`, `/flights/compare`, `/hotels`, `/tours` |
| Reserva | `/booking/summary`, `/booking/passengers`, `/booking/payment`, `/booking/confirmation` |
| Minha viagem | `/itinerary`, `/account` |
| Ações da reserva | `/itinerary/:codigo`, `/itinerary/:codigo/finance` (não são itens globais) |
| Públicas | `/login`, `/cadastro` |

A aplicação usa HashRouter, portanto os caminhos aparecem depois de `#` no navegador. `/finance` é um redirecionamento de compatibilidade e `/checklist` foi removido. A rota coringa `*` apresenta a tela 404.

`constantes/destinos.ts` contém `ESTILOS_DESTINO`, um mapa de rótulos para `beach`, `snow`, `urban`, `adventure`, `todos`, e `ehEstiloDestino`, uma função de validação do filtro. Nenhum destino precisa ser cadastrado nessa constante; os destinos vêm do catálogo do backend.
