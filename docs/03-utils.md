# Utils — funções auxiliares

Utilitários não carregam dados nem armazenam estado de página.

| Arquivo / função | Entrada | Retorno / exemplos |
|---|---|---|
| `formatacao.ts` / `formatarMoeda` | `number` | String monetária BRL, ex.: 1500 → R$ 1.500,00. |
| `formatacao.ts` / `formatarData` | data ISO `YYYY-MM-DD` | `DD/MM/YYYY`, sem conversão de fuso. Usada em roteiro e confirmação. |
| `formatacao.ts` / `obterUrlImagem` | nome de arquivo | URL baseada em `import.meta.env.BASE_URL`, para assets de `public/images`. |
| `obterMetadadosPagina.ts` / `obterMetadadosPagina` | `pathname` | `{ titulo, descricao }` usado pelo Header; reconhece detalhes e financeiro por reserva e rotas de destinos. |

Exemplo:

```ts
formatarData('2027-05-12'); // 12/05/2027
formatarMoeda(15870); // R$ 15.870,00
obterMetadadosPagina('/itinerary/ROAM-DEMO-001/finance');
// { titulo: 'Controle financeiro', descricao: 'Minha viagem · Roamly' }
```

Os valores monetários permanecem números durante cálculos; formatação ocorre somente na renderização. Não use `new Date('YYYY-MM-DD')` apenas para formatar data civil: a conversão UTC pode mudar o dia em alguns fusos.
