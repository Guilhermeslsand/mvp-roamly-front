# Layouts — estrutura e composição visual

## LayoutPrincipal

O `LayoutPrincipal.tsx` é renderizado para as rotas autenticadas do `App.tsx`. Ele compõe as regiões permanentes:

```text
LayoutPrincipal
├── Sidebar → GrupoNav → ItemNav
└── estrutura
    ├── Header → Avatar + link de conta
    └── main → Outlet → página atual
```

O `useLocation()` fornece o caminho para determinar os metadados da rota. O layout carrega o perfil com `servicos.perfil.obter()`. O `LayoutOutletContext` disponibiliza `atualizarPerfil` para MinhaConta sincronizar o nome do cabeçalho depois de salvar. O Outlet principal permanece sem chave para manter o ReservaProvider montado entre as etapas. `RotasPlanejamento` usa `key={pathname}` somente no Outlet interno, preservando o contexto e reiniciando os formulários de cada etapa. As páginas históricas usam `key={codigo}` no App para separar reservas.

`Header` utiliza BEM, avatar circular, nome truncado quando necessário, subtítulo e link para `/account`. `Sidebar` renderiza os grupos declarados em `constantes/navegacao.ts`. Meu roteiro continua destacado em suas rotas filhas. O menu não possui financeiro ou checklist globais. O antigo rodapé de navegação demonstrativa foi retirado para não pular etapas de salvamento; cada página possui suas ações.

O layout não conhece orçamento, bagagem, seleção de reserva ou regras de pagamento. O modal pertence à página MeuRoteiro, única região que o abre.

## AutenticacaoLayout

`AutenticacaoLayout.tsx` recebe `titulo`, `descricao` e `children`, compartilhando estrutura entre Login e Cadastro. Não executa autenticação; as páginas utilizam o contexto para isso.

## Estilização e acessibilidade

CSS puro com classes BEM, variáveis globais e folhas específicas por componente. O layout oferece atalho para conteúdo principal. A tabela utiliza caption, cabeçalhos e rolagem horizontal em telas estreitas; o modal reutiliza o elemento HTML `dialog` e permite fechar via botão ou Escape.
