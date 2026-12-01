# Backend — integração, endpoints, retornos e páginas

Base: `VITE_API_URL` (padrão `http://localhost:8000`). O cliente completa `/api/v1` quando necessário. A tabela usa caminhos relativos a esse prefixo. Swagger: `/docs` e OpenAPI: `/openapi.json`. Os endpoints administrativos/comerciais em inglês do backend não são utilizados pelo frontend acadêmico.

## Respostas reutilizadas

- **DetalhesReserva** (`ReservaApi`): `viagem`, `destinos`, `destino`, `voos`, `voo`, `hoteis`, `hotel`, `passeios`, `passeios_selecionados`, `passageiros`, `metodo_pagamento`, `confirmada`, `codigo_reserva`, `noites`, `custos` (voos, hotel, passeios, taxas), `total`, `valor_a_pagar`, `quantidade_parcelas`, `pagamento`, `condicoes_pagamento`, `demonstracao`. A API recalcula a cotação nas operações do rascunho; para reserva confirmada devolve snapshot.
- **ResumoReserva[]**: `codigo_reserva`, `destino`, `viagem`, `valor_a_pagar` por reserva confirmada. Não inclui listas de ofertas.
- **DadosFinanceiros**: `orcamento`, `despesas` (cada item: `id`, `descricao`, `valor`).
- **ItemBagagem[]**: coleção de `id`, `descricao`, `concluido`.
- **Perfil**: `nome`, `email`, `telefone`.
- **Destino[]**: `id`, `cidade`, `pais`, `aeroporto`, `imagem`, `preco`, `descricao`, `estilo`, `compatibilidade`.

## Catálogo e planejamento

As operações `reserva.*` de leitura e edição do rascunho são chamadas pelo `ReservaProvider`. A coluna de consumidores indica as páginas que utilizam as ações compartilhadas. Apenas a listagem de destinos consulta o catálogo diretamente; reservas confirmadas continuam com serviços independentes.

| Função pública | Método / endpoint | Entrada HTTP | Retorno | Tela que usa ou pode usar |
|---|---|---|---|---|
| `catalogo.listarDestinos(estilo?)` | GET `/destinos` | query `estilo` opcional (`praia`, `neve`, `urbano`, `aventura`) | Destino[] | Destinos; pode ser usada na home |
| `reserva.obter()` | GET `/reserva` | — | DetalhesReserva | ReservaProvider (uma leitura por entrada no fluxo; todas as etapas consomem o estado) |
| `reserva.iniciar()` | POST `/reserva/nova` | — | DetalhesReserva | DadosViagem (quando reserva anterior já confirmada) |
| `reserva.atualizarViagem(patch)` | PATCH `/reserva/viagem` | `origem`, `destino_id`, `data_ida`, `data_volta`, `quantidade_passageiros`, `motivo`, `estilo` (parciais) | DetalhesReserva | DadosViagem e Destinos |
| `reserva.selecionarVoo(id)` | PUT `/reserva/voo` | `voo_id` | DetalhesReserva | PesquisaVoos, CompararVoos |
| `reserva.selecionarHotel(id)` | PUT `/reserva/hotel` | `hotel_id` | DetalhesReserva | Hospedagem (`page07.tsx`) |
| `reserva.alternarPasseio(id)` | POST `/reserva/passeios/{passeio_id}/alternar` | ID no caminho | DetalhesReserva | Passeios (`page08.tsx`) |
| `reserva.salvarPassageiros(passageiros)` | PUT `/reserva/passageiros` | `passageiros[]` com `nome`, `passaporte`, `data_nascimento`, `email` | DetalhesReserva | Passageiros |
| `reserva.selecionarPagamento(metodo, parcelas)` | PUT `/reserva/pagamento` | `metodo_pagamento`, `quantidade_parcelas` | DetalhesReserva | Pagamento |
| `reserva.confirmar(aceitou, valor)` | POST `/reserva/confirmar` | `aceitou_simulacao`, `valor_esperado` | DetalhesReserva confirmada e código | Pagamento; Confirmacao lê o resultado do Context |
| `reserva.roteiro()` | GET `/reserva/roteiro` | — | `destino`, `viagem`, `confirmada`, `codigo_reserva`, `atividades[]` | Disponível para consulta do planejamento atual; não é utilizado pelas novas telas de reservas históricas. |

## Gestão de reservas confirmadas

`{codigo}` deve ser o código da reserva selecionada, não um ID de usuário. A sessão identifica o proprietário.

| Função pública | Método / endpoint | Entrada | Retorno | Consumidor |
|---|---|---|---|---|
| `reserva.listar()` | GET `/reservas` | — | ResumoReserva[] | MeuRoteiro |
| `reserva.obterPorCodigo(codigo)` | GET `/reservas/{codigo}` | Código no caminho | DetalhesReserva | DetalhesRoteiro, ControleFinanceiro |
| `financeiro.obter(codigo)` | GET `/reservas/{codigo}/financeiro` | — | DadosFinanceiros | ControleFinanceiro |
| `financeiro.atualizarOrcamento(codigo, valor)` | PATCH `/reservas/{codigo}/financeiro/orcamento` | `orcamento` | DadosFinanceiros | ControleFinanceiro / ControleOrcamento |
| `financeiro.adicionarDespesa(codigo, descricao, valor)` | POST `/reservas/{codigo}/financeiro/despesas` | `descricao`, `valor` | DadosFinanceiros | ControleFinanceiro / FormularioDespesa |
| `financeiro.removerDespesa(codigo, id)` | DELETE `/reservas/{codigo}/financeiro/despesas/{despesa_id}` | ID no caminho | DadosFinanceiros | ControleFinanceiro / TabelaDespesas |
| `listaBagagem.obter(codigo)` | GET `/reservas/{codigo}/lista-bagagem` | — | ItemBagagem[] | ChecklistBagagem (modal em MeuRoteiro) |
| `listaBagagem.adicionar(codigo, descricao)` | POST `/reservas/{codigo}/lista-bagagem` | `descricao` | ItemBagagem[] | ChecklistBagagem |
| `listaBagagem.alternar(codigo, id)` | POST `/reservas/{codigo}/lista-bagagem/{item_id}/alternar` | ID no caminho | ItemBagagem[] | ChecklistBagagem |
| `perfil.obter()` | GET `/perfil` | — | Perfil | LayoutPrincipal, MinhaConta |
| `perfil.atualizar(patch)` | PATCH `/perfil` | `nome`, `email`, `telefone` (parciais) | Perfil | MinhaConta |

## Autenticação (cliente HTTP)

| Função | Método / endpoint | Entrada | Resposta | Uso |
|---|---|---|---|---|
| `autenticar(dados, false)` | POST `/autenticacao/entrar` | `email`, `senha` | tokens, expirações, tipo e usuário | Login via AutenticacaoProvider |
| `autenticar(dados, true)` | POST `/autenticacao/cadastro` | `nome`, `email`, `cpf`, `senha` | tokens e usuário | Cadastro via provider |
| `renovar()` | POST `/autenticacao/renovar` | `token_atualizacao` | novos tokens e usuário | cliente HTTP após 401 |
| `sair()` | POST `/autenticacao/sair` | JWT no header | mensagem | MinhaConta via provider |

## Endpoints públicos de catálogo e legados

O backend também oferece `GET /catalogo` (destinos e ofertas do Nepal, por compatibilidade), `GET /destinos/{destino_id}` (um destino), `GET /destinos/{destino_id}/ofertas` (voos, hotéis, passeios), `GET /destinos/{destino_id}/voos`, `/hoteis`, `/passeios` (coleção específica). A pesquisa, comparação e seleção utilizam o estado carregado por `ReservaProvider` via `reserva.obter()`, pois a resposta inclui as ofertas e a cotação da escolha corrente. Os endpoints `/financeiro` e `/lista-bagagem` sem código permanecem no backend somente para clientes legados; não são usados pelo React atualizado. `GET /autenticacao/meu-usuario` também está disponível, mas o layout usa `/perfil`.

## Exemplo de uma reserva específica

```http
GET /api/v1/reservas/ROAM-DEMO-001/financeiro
Authorization: Bearer <token_acesso>
```

```json
{"orcamento": 10000, "despesas": [{"id": "d1", "descricao": "Transporte", "valor": 150}]}
```

Valores ilustrativos. A resposta real depende do seed e das alterações feitas. Ao cadastrar despesas, o backend valida valores positivos; a confirmação valida os passageiros, data e cotação. Erros comuns: 401 (sessão), 404 (recurso inexistente ou de outro usuário), 409 (cotação alterada), 422 (dados inválidos), 429 (limite de requisições). Não enviar preços editados pelo cliente nem informações reais de pagamento.
