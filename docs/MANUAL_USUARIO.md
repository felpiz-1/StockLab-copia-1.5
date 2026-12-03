# Manual do usuário — StockLab 1.5

Siga as [instruções de execução](../README.md#como-executar). Para os procedimentos, use a conta fictícia `gerente@stocklab.test` com a senha inicial `demo123`.

![Tela inicial de login](evidencias/01-login.png)

## 1. Cadastrar um produto

1. Entre no StockLab e abra **Produtos** no menu.
2. Clique em **Novo produto**.
3. Preencha o nome `Mouse Aula 6`, o código `AULA-06`, a categoria **Acessórios**, o preço unitário `49,90` e a quantidade `5`.
4. Clique em **Salvar produto**.

O item aparece na tabela com 5 unidades. Se a tabela estiver filtrada, limpe a busca e os filtros para encontrá-lo.

![Produto cadastrado com cinco unidades](evidencias/02-produto-cadastrado.png)

## 2. Registrar uma saída e verificar o alerta

1. Abra **Movimentações** e clique em **Registrar movimentação**.
2. Selecione **Mouse Aula 6 · AULA-06**, escolha **Saída** e informe a quantidade `2`.
3. Salve a movimentação e confirme que ela aparece no histórico.
4. Abra **Alertas** e selecione **Estoque baixo**.

O produto aparece com 3 unidades no alerta e em **Produtos**. Quando uma saída utiliza todo o saldo, o item passa para **Sem estoque**. Se a quantidade exceder o saldo, a saída é recusada.

![Alerta do produto com três unidades após a saída](evidencias/03-alerta-apos-saida.png)

## 3. Consultar e gerenciar contas de demonstração

- **Gerente:** abra **Gestão de contas** para consultar a lista ou cadastrar uma conta. Preencha nome, e-mail fictício e perfil e clique em **Criar conta e gerar senha**. A senha temporária aparece na tela. Para outra conta ativa, use **Redefinir senha** ou **Inativar conta** e confirme.
- **Funcionário:** entre com `funcionario@stocklab.test` e a senha inicial `demo123`. Abra **Minha conta**, informe a senha atual, digite e confirme a nova senha e clique em **Salvar nova senha**. A troca é opcional no primeiro acesso e pode ser feita depois.

![Gestão de contas no perfil Gerente](evidencias/04-gestao-de-contas.png)

![Minha conta no perfil Funcionário](evidencias/05-minha-conta.png)

## Dúvidas comuns

- **Precisa de internet?** Apenas para obter os arquivos e acessar GitHub ou Trello. A aplicação pode rodar localmente.
- **Onde ficam os dados?** No navegador. Limpar o armazenamento pode apagar os dados da demonstração.
- **Por que a opção Gestão de contas não aparece?** Ela é reservada ao Gerente. O login é demonstrativo e usa contas fictícias.
- **Onde comunicar um problema?** Registre a tela, o perfil, os passos e a mensagem exibida no [quadro StockLab](https://trello.com/b/d7TjJGB5/stocklab).
