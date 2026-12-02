# Services — camada de comunicação com a API

A página não precisa construir URLs, enviar cabeçalhos JWT ou converter os nomes de campos. As páginas de gestão consultam o objeto `servicos`, importado de `src/servicess/index.ts`. Durante o planejamento, `ReservaProvider` concentra as chamadas de gravação e a leitura do rascunho; as etapas solicitam ações nomeadas ao contexto.

```text
Página / componente → ReservaProvider (planejamento) → servicos → cliente HTTP (fetch) → FastAPI
                            ← mapeadores ← JSON da API ← PostgreSQL
```

## Arquivos e responsabilidades

| Arquivo | Responsabilidade |
|---|---|
| `services/index.ts` | Exporta `servicos`, instância única da implementação HTTP. |
| `services/contratos.ts` | Interfaces de serviços e modelos de resposta; declara parâmetros e tipos de retorno. |
| `services/http/index.ts` | Implementa os contratos. Os grupos `catalogo`, `reserva`, `financeiro`, `listaBagagem` e `perfil` separam operações de negócio. |
| `services/http/cliente.ts` | Monta URL e cabeçalhos; autentica; executa requisições; renova tokens; trata erros e sessão expirada. |
| `services/http/mapeadores.ts` | Converte campos JSON em português nos tipos já utilizados pelas telas e traduz as entradas para o backend. |

## Exemplo de uso

```ts
const reservas = await servicos.reserva.listar();
const codigo = reservas[0]?.bookingCode;
if (codigo) {
  const detalhes = await servicos.reserva.obterPorCodigo(codigo);
  const financeiro = await servicos.financeiro.obter(codigo);
  console.log(detalhes.destination.city, financeiro.budget);
}
```

Todas as funções retornam Promises. `await` aguarda o resultado; `try/catch` trata falhas. As funções de alteração retornam o estado atualizado, permitindo que o Provider ou as telas de gestão atualizem o estado sem recalcular regras de negócio.

## Funções internas do cliente

- `definirSessao(novos)`: guarda os tokens, incrementa a geração da sessão e invalida uma renovação anterior.
- `temSessao()`: informa se há tokens em memória.
- `enviar(caminho, metodo, corpo, token)`: executa fetch; adiciona JSON e Authorization quando apropriado.
- `ler<T>(res)`: retorna o JSON tipado ou transforma a resposta de erro em `Error`.
- `renovar()`: utiliza uma única Promise de refresh compartilhada entre requisições concorrentes.
- `requisitar<T>(caminho, metodo, corpo)`: executa a requisição autenticada e repete uma vez após 401/refresh. A geração de sessão evita que uma resposta antiga substitua tokens de outra sessão.
- `autenticar(dados, cadastro)`: chama cadastro ou login e grava os tokens recebidos.
- `sair()`: solicita logout e sempre limpa a sessão local.
- `expirar()`: limpa tokens e emite o evento `roamly:sessao-expirada`.

## Mapeadores

`destino`, `voo`, `hotel`, `passeio`, `viagem`, `passageiro`, `condicao`, `reserva`, `resumoReserva`, `roteiro`, `financeiro`, `bagagem`, `perfil` convertem respostas. `viagemApi`, `passageiroApi`, `pagamentoApi`, `perfilApi` convertem entradas. `estilosApi` traduz o filtro para a enumeração do servidor.

Exemplo: `codigo_reserva` vira `bookingCode`; `orcamento` vira `budget`; `concluido` vira `done`. Não há conversão de preços para texto dentro dos serviços: isso é responsabilidade da apresentação.

Para consultar cada função pública, suas entradas, endpoints e páginas, veja [08-endpoints.md](08-endpoints.md).
