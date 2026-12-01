# Fluxo de múltiplas reservas

## Planejamento em edição

`ReservaContext` mantém o rascunho compartilhado entre as etapas de escolha, cotação e confirmação. O Provider consulta os serviços e utiliza a resposta do backend para atualizar o estado. Após confirmar, a página de confirmação recebe o mesmo resultado, inclusive o código. Quando o usuário acessa MeuRoteiro, o Provider desmonta; a coleção histórica continua consultada separadamente. Veja [05-context.md](05-context.md).

## Seleção de uma reserva confirmada

`MeuRoteiro.tsx` consulta `reserva.listar()`. O componente `Table` recebe os registros e configura as colunas Reserva, Destino, Período, Valor, Roteiro, Financeiro e Checklist. Cada ação utiliza o `bookingCode` da linha.

```text
MeuRoteiro
├── Detalhes → /itinerary/:codigo → DetalhesRoteiro → obterPorCodigo(codigo)
├── Gastos → /itinerary/:codigo/finance → ControleFinanceiro → obter(codigo)
└── Bagagem → Modal → ChecklistBagagem(codigo) → obter(codigo)
```

A página de detalhes preserva os cards de destino, duração, passageiros e tabela de programação. Passeios sem agenda aparecem como “A definir”; não são inventados horários de volta. Financeiro soma valor a pagar do pacote e despesas extras, exibe orçamento e permite alterações. A lista de bagagem preserva o progresso, marcação e inclusão de itens. As operações retornam a coleção atualizada do servidor.

## Persistência

O backend conserva a tabela `planejamentos_roamly`, com uma linha por usuário. A coluna JSONB `estado` mantém o rascunho e a chave `reservas`, um mapa por código:

```json
{
  "reservas": {
    "ROAM-DEMO-001": {"snapshot": {}, "financeiro": {"orcamento": 10000, "despesas": []}, "bagagem": []},
    "ROAM-DEMO-002": {"snapshot": {}, "financeiro": {"orcamento": 20000, "despesas": []}, "bagagem": []}
  }
}
```

O snapshot completo registra os dados retornados na confirmação. Ao modificar um rascunho confirmado ou iniciar outro, o arquivo antigo permanece. O repositório bloqueia a linha de usuário durante a transação, evitando sobrescritas concorrentes. `arquivar` incorpora a reserva confirmada legada (quando ainda existe no estado); reservas sobrescritas antes desta versão não podem ser recuperadas automaticamente.

A escolha de JSONB preserva a arquitetura acadêmica e simplifica a migração. Não é um modelo relacional normalizado de reservas/itens, e snapshots podem crescer com o catálogo. Em produção, seria recomendável normalizar reservas, despesas, itens e ofertas em tabelas independentes, com índices e paginação. A tabela `catalogo_roamly` possui uma linha por oferta, com campos JSONB e chave composta `tipo + destino_id + item_id`.

## Seed

Após executar `alembic upgrade head`, use `python -m app.scripts.seed_roamly`. Em um banco novo, o seed registra 32 destinos, 288 voos, 256 hospedagens e 352 passeios/extras (928 registros no catálogo), além de 6 reservas de demonstração para `cliente1@roamly.example.com`. Todos os registros são ilustrativos. O script não apaga dados e utiliza chaves estáveis; uma reexecução não duplica a massa do seed nem altera os itens já existentes. O cliente existente mantém sua senha.
