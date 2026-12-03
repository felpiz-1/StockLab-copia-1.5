# Documentação técnica — StockLab 1.5

**Unidade curricular:** Projetos de Software · SENAI, Aula 06

**Data da documentação:** 3 de dezembro de 2026

**Versão analisada:** StockLab 1.5, branch `main`, commit [`5e0a56e`](https://github.com/felpiz-1/StockLab-copia-1.5/commit/5e0a56e34aef17e3fc51337815ce4eb82f342231). O repositório consultado não tem tag de lançamento.

**Equipe:** `felpiz-1` consta como autor no Git. Os demais integrantes não foram identificados nas fontes consultadas.

O StockLab é uma demonstração local de gestão de estoque para gerentes e funcionários de loja. A versão analisada está disponível no GitHub. A validação do cartão 5.10 segue em andamento no Trello.

## Escopo

- **Visão geral e Alertas:** indicadores de estoque baixo e zerado, lista de produtos ativos em alerta e filtro por situação.
- **Produtos:** cadastro, busca, filtros por categoria e situação do estoque e exportação CSV. O Gerente confirma edições, inativações e reativações.
- **Movimentações:** cadastro de entradas e saídas e consulta ao histórico. A quantidade é um inteiro positivo, e o saldo pode chegar a zero. Saídas acima do saldo são recusadas. Produtos inativos ficam fora de novas movimentações.
- **Acesso demonstrativo:** login e saída, opção de manter a sessão neste navegador e apresentação por perfil. O Gerente cria contas fictícias, redefine senhas e inativa contas. **Minha conta** permite trocar a própria senha.
- **Fora do escopo:** autenticação segura, autorização no servidor, banco de dados, sincronização entre dispositivos e recuperação de senha por e-mail.

Para aceitar uma alteração, verificar o fluxo no navegador, a atualização das telas e, quando houver gravação, a persistência após recarregar. Vincular a evidência ao cartão e ao commit correspondente.

## Como executar

1. Obtenha uma cópia do [repositório](https://github.com/felpiz-1/StockLab-copia-1.5) ou extraia seu ZIP.
2. Abra a pasta `StockLab` e execute `index.html` em um navegador moderno. O projeto usa HTML, CSS e JavaScript e não exige instalação de pacotes nem conexão a banco de dados.
3. Se o navegador restringir o armazenamento ao abrir o arquivo diretamente, execute `python -m http.server 8000 --bind 127.0.0.1` dentro da pasta `StockLab` e acesse `http://127.0.0.1:8000/`. O servidor serve arquivos estáticos.
4. Entre com `gerente@stocklab.test` ou `funcionario@stocklab.test`. Na primeira execução, a senha fictícia de ambos é `demo123`. O login abre a **Visão geral** e mostra o perfil no cabeçalho.
5. Se o login falhar, confira a senha da conta neste navegador. Uma conta pode ter sido inativada ou ter a senha alterada. Para testar os dados iniciais sem afetar o estoque existente, use um perfil separado do navegador.

Git é usado para versionamento e Trello para acompanhamento. O editor de código é opcional para execução.

## Documentos

- [Arquitetura e fluxo de dados](docs/ARQUITETURA.md)
- [Manual do usuário e capturas](docs/MANUAL_USUARIO.md)
- [Histórico de mudanças e pendências](CHANGELOG.md)
- [Quadro StockLab no Trello](https://trello.com/b/d7TjJGB5/stocklab)
