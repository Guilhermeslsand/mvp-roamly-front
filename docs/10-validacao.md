# Validação e teste manual

## Executado na versão anterior (múltiplas reservas)

- 25 testes unitários específicos de planejamento, metadados ORM e seed passaram. Cobrem snapshot, isolamento de usuários, múltiplas reservas, orçamento e checklist, recuperação da reserva legada e idempotência do catálogo em SQLite.
- Análise sintática de arquivos TypeScript/TSX com o compilador TypeScript disponível, sem erros de sintaxe.
- `python -m compileall -q app alembic` no backend.

## Limitações do ambiente

A instalação `npm ci` falhou por DNS ao acessar registry.npmjs.org. Não houve build completo do Vite, lint completo ou teste visual no navegador. Não havia PostgreSQL/Redis ativos e faltavam dependências Python `psycopg` e `pwdlib`; as migrations e a criação real do usuário não foram executadas em PostgreSQL. A suíte geral também apresenta três testes legados de compras administrativas que tentam substituir `UserRepository` inexistente em `app.modules.purchases.service` (módulo não alterado). O teste de seed usa SQLite apenas para o modelo de catálogo.

## Roteiro recomendado após instalação

1. Inicie PostgreSQL e Redis, execute migrations, seed e API. Inicie o frontend com `npm ci` e `npm run dev`.
2. Faça login como cliente1. Abra Meu roteiro e confira as seis reservas do seed. Abra os detalhes de duas linhas; verifique destino, datas e código diferentes.
3. Abra o financeiro da primeira reserva, registre uma despesa e altere o orçamento. Abra outra reserva: as alterações não devem aparecer nela. Volte à primeira e confira a persistência.
4. Abra o checklist de uma reserva, marque um item e adicione outro. Feche com Escape e reabra; abra o checklist de outra reserva e confirme o isolamento.
5. Verifique que Minha conta não possui card de reserva e que o avatar/nome do header atualiza após salvar o perfil.
6. Digite `#/finance`: deve retornar a Meu roteiro. Digite `#/checklist` ou `#/rota-inexistente`: deve exibir 404. Teste `#/itinerary/codigo-invalido/finance`: deve informar erro sem exibir dados de outra reserva.
7. Faça logout e entre com outro usuário. Tente consultar um código do cliente1: a API deve retornar 404.
8. Faça uma nova viagem, escolha destino do catálogo ampliado, voo, hotel, passeio/extra, passageiros e pagamento simulado. Confirme e verifique que uma nova linha aparece sem substituir as anteriores.
9. Reexecute o seed e confira que as seis reservas do seed não foram duplicadas e as alterações realizadas pelo usuário não foram apagadas.
10. Execute `npm run build` e `npm run lint`; verifique desktop e mobile. No backend, execute `pytest` após instalar as dependências.

## Validação da refatoração ReservaContext

- Análise sintática com TypeScript 5.8.3: 95 arquivos TS/TSX, sem erros sintáticos.
- Checagem de tipos do Context/Provider e seus serviços importados, em modo estrito, com declarações mínimas temporárias de React/Router/Vite. Não substitui a tipagem das dependências reais.
- Dez verificações em uma simulação isolada da lógica do Provider com hooks e serviços simulados: carregamento inicial/repetição de efeito, navegação sem leitura adicional, bloqueio de gravações simultâneas, tratamento de falha, avanço após persistência, não redirecionamento após mudança manual de etapa, confirmação, novo planejamento, desmontagem/reentrada e recuperação de falha de consulta. Não são testes executados com React real.
- `npm ci` não pôde instalar as dependências: registry npm indisponível com erro DNS `EAI_AGAIN`. Build completo, lint, integração e comportamento no navegador não foram executados nesta versão. Backend não alterado.

### Teste manual do contexto

1. Entre no sistema e abra Dados da viagem. No DevTools, aba Network, filtre `/reserva`: deve haver uma leitura inicial.
2. Salve a viagem, navegue para Preferencias, escolha destino, selecione voo, hotel e passeios. Confira que cada seleção gera apenas a operação de escrita correspondente e que a troca de página não gera outro GET `/reserva`. Destinos ainda consulta GET `/destinos`.
3. Volte a etapas anteriores. Verifique as escolhas persistidas, o resumo e a cotação. Edite o destino e confira se voos/hotéis/passeios são atualizados a partir da resposta da API.
4. Simule erro de rede durante uma alteração: deve aparecer um alerta, manter a última reserva carregada e não avançar automaticamente. Restaure a rede e use Atualizar dados ou tente a ação novamente.
5. Com rede lenta, clique duas vezes na mesma ação e navegue manualmente para outra etapa. Não deve haver gravação duplicada; a etapa nova deve aguardar a resposta e não ser redirecionada por uma ação da etapa antiga.
6. Confirme a compra simulada. O código deve aparecer na Confirmação sem outra leitura do rascunho. Acesse Meu roteiro: confira a nova reserva histórica e o isolamento das anteriores.
7. Saia do fluxo, volte e confira a recuperação pelo GET `/reserva`. Faça logout e login com outro cliente e confirme que nenhum dado da sessão anterior é exibido. Atualizar a página exige novo login porque os tokens estão em memória.
8. Execute `npm ci`, `npm run build` e `npm run lint` em seu ambiente com acesso ao npm.
