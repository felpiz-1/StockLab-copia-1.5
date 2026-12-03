# Manual do usuário — StockLab 1.5

## Instalar e executar no seu computador

O StockLab é uma aplicação demonstrativa feita em HTML, CSS e JavaScript. Para executá-la, basta ter os arquivos do projeto e um navegador atualizado, como Chrome, Edge ou Firefox. O funcionamento local dispensa instalador, Node.js e banco de dados. O Python é opcional e só é usado no procedimento com servidor local.

### 1. Baixar e extrair o projeto

1. Abra o [repositório StockLab-copia-1.5](https://github.com/felpiz-1/StockLab-copia-1.5/tree/main) no GitHub. Se aparecer uma solicitação de acesso, entre na conta que tem acesso ao repositório.
2. Na branch **main**, clique em **Code → Download ZIP**.
3. Abra a pasta de downloads e extraia o ZIP inteiro. No Windows, clique com o botão direito e escolha **Extrair Tudo**. No macOS, dê dois cliques no ZIP. No Linux, use a opção de extração do gerenciador de arquivos.
4. Na pasta extraída, entre em **StockLab**. Confira se `index.html`, `styles.css` e `app.js` estão juntos nessa pasta. Mantenha os três arquivos no mesmo local.

### 2. Abrir direto no navegador

1. Dê dois cliques em **index.html** na pasta extraída. Se abrir em um editor, use **Abrir com** e selecione o navegador.
2. A tela **Boas-vindas de volta** deve aparecer. Nesse modo, o endereço começa com `file://`.
3. Faça login com uma das contas fictícias da tabela abaixo. Depois de entrar, confira a tela **Visão geral** e seu perfil no cabeçalho.

### Alternativa — rodar com servidor local

Use este modo se o navegador restringir o armazenamento quando o arquivo é aberto diretamente, ou se quiser usar um endereço fixo para a demonstração.

1. Confira se o Python 3 está instalado. No Windows, abra o PowerShell e execute `py --version`. No macOS ou Linux, abra o Terminal e execute `python3 --version`. Se o comando correspondente estiver indisponível, instale o Python 3 ou use o modo de abertura direta.
2. Abra o terminal na pasta que contém o `index.html`. No Windows, abra a pasta **StockLab** no Explorador, digite `powershell` na barra de endereço e pressione **Enter**. No macOS ou Linux, digite `cd ` no terminal, arraste a pasta **StockLab** para a janela para inserir o caminho e pressione **Enter**.
3. Inicie o servidor com o comando do seu sistema.

   **Windows (PowerShell)**

   ```powershell
   py -m http.server 8000 --bind 127.0.0.1
   ```

   **macOS ou Linux**

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

4. Mantenha o terminal aberto e acesse [http://127.0.0.1:8000/index.html](http://127.0.0.1:8000/index.html) no navegador.
5. Para encerrar o servidor, volte ao terminal e pressione **Ctrl+C**.

### 3. Entrar na demonstração

| Perfil | E-mail fictício | Senha inicial |
|---|---|---|
| Gerente | `gerente@stocklab.test` | `demo123` |
| Funcionário | `funcionario@stocklab.test` | `demo123` |

Preencha o e-mail e a senha e clique em **Entrar**. Use **Sair** no cabeçalho para voltar à tela de login ou trocar de perfil. Para os procedimentos de estoque deste manual, use a conta **Gerente**. As senhas da tabela valem para um navegador com os dados iniciais.

### Se algo não funcionar

| Sintoma | O que conferir |
|---|---|
| A página aparece sem estilo ou os botões não respondem | Extraia o ZIP inteiro e confira se os três arquivos estão juntos. Abra o `index.html` da pasta extraída e recarregue a página. |
| O navegador mostra uma lista de arquivos ou erro 404 | Confirme que o terminal foi aberto na pasta **StockLab** que contém `index.html`, reinicie o servidor e confira a URL. |
| A porta 8000 está em uso | Substitua `8000` por `8081` no comando e acesse `http://127.0.0.1:8081/index.html`. |
| O navegador não consegue se conectar | Confirme que o servidor continua rodando no terminal e que a porta da URL é a mesma do comando. |
| A senha de demonstração não funciona | Confira o e-mail e se a senha já foi trocada ou a conta foi inativada. Para experimentar com os dados iniciais, abra a demonstração em outro perfil do navegador. |
| Os dados parecem ter sumido | Confira o navegador, o perfil e o endereço usados anteriormente. Alternar entre `file://` e HTTP, mudar a porta ou limpar os dados do site pode fazer a aplicação carregar outro armazenamento local. |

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
