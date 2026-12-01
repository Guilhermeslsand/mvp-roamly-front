# Autenticação e autorização

## Fluxo

1. Login ou Cadastro chama `useAutenticacao()`.
2. O Provider invoca `autenticar`, que envia POST para `/autenticacao/entrar` ou `/autenticacao/cadastro`.
3. FastAPI valida credenciais e emite JWT de acesso e refresh. O backend utiliza Redis para sessões e rotação do refresh; o navegador recebe tokens em memória.
4. O Provider indica `autenticado = true`. `RotasProtegidas` libera o `LayoutPrincipal`; as rotas públicas redirecionam usuários autenticados à home.
5. `requisitar` acrescenta `Authorization: Bearer <token_acesso>`. Em 401 tenta refresh uma vez, usando a Promise compartilhada para não reutilizar o mesmo token rotativo.
6. No logout, a API revoga a sessão e o navegador limpa o estado. Se a renovação não for válida, o evento `roamly:sessao-expirada` força retorno ao login.

Os tokens não são gravados em `localStorage` ou `sessionStorage`. Atualizar a página elimina a sessão local, exigindo novo login. Não há armazenamento de número de cartão ou CVV. O ReservaProvider fica dentro das rotas protegidas, portanto é desmontado ao encerrar a sessão. Ao autenticar novamente e voltar ao planejamento, o Provider recupera o rascunho do usuário autenticado.

## Segurança da seleção de reserva

O código da reserva na URL é um identificador, não uma credencial. O backend obtém o ID do usuário da sessão autenticada; as consultas usam somente a coleção de reservas daquele usuário. Um código de outro usuário retorna HTTP 404; nenhuma alteração é aplicada. A proteção da rota React é apenas de navegação, nunca substitui a autorização do backend.

Em produção use HTTPS, configure CORS para o domínio correto, mantenha secrets no servidor, restrinja o banco e não execute o seed de demonstração. Para testes utilize os usuários e dados fictícios de desenvolvimento.
