# Arquitetura — StockLab 1.5

O StockLab é uma aplicação estática executada no navegador. O JavaScript carrega os dados iniciais de demonstração e usa o armazenamento da origem para recuperar alterações anteriores.

```mermaid
flowchart LR
    U[Gerente ou Funcionário] --> H["Interface · index.html"]
    C["Estilos · styles.css"] --> H
    H -->|Eventos de navegação e formulários| J["Lógica · app.js"]
    J -->|Atualiza telas| H
    J <-->|Lê e grava dados| L["localStorage do navegador"]
```

## Arquivos e dependências

| Arquivo | Responsabilidade |
|---|---|
| `StockLab/index.html` | Formulário de login, navegação, dashboard, catálogo, alertas, movimentações, contas e diálogos. Carrega o CSS e o script da aplicação. |
| `StockLab/styles.css` | Layout, adaptação a larguras menores e apresentação visual das telas. |
| `StockLab/app.js` | Eventos, validação, renderização, exportação CSV, regras de estoque e perfis de demonstração. |
| `StockLab/LEIA-ME.txt` | Instruções iniciais da atividade. |
| `StockLab/Roteiro_Alunos_StockLab.pdf` | Material didático incluído no repositório. |

## Fluxo dos dados

| Chave | Conteúdo |
|---|---|
| `stocklab.demo.v14` | Produtos e histórico de movimentações no mesmo registro JSON. A chave histórica aparece no código da versão 1.5. |
| `stocklab.demo.accounts` | Contas fictícias, perfis, senhas de demonstração e situação de acesso. |
| `stocklab.demo.login` | Identificador da conta quando **Manter conectado** está marcado. O botão **Sair** remove o identificador. |

- **Movimentação:** o formulário valida produto ativo, tipo, quantidade e saldo. A aplicação grava uma cópia dos dados com o novo saldo e o registro de histórico antes de atualizar a interface.
- **Alertas:** produtos ativos com saldo de 0 a 4 entram na lista. O dashboard separa saldo zero e saldo de 1 a 4. Catálogo, indicadores e alertas são recalculados após alterações.
- **Acesso:** o JavaScript valida a conta fictícia e decide quais ações aparecem. No painel do Gerente, mudanças de conta são gravadas localmente. A aplicação observa alterações das contas em outras abas da mesma origem.

## Decisões e riscos

| Decisão | Impacto e limite |
|---|---|
| Manter os dados no navegador | Facilita a demonstração offline após obter os arquivos. Limpar os dados do site ou mudar de navegador, perfil ou origem pode ocultar ou apagar os registros locais. |
| Validar perfis no JavaScript | Permite demonstrar as regras de Gerente e Funcionário. O usuário pode inspecionar e alterar dados locais, por isso o ambiente aceita somente contas e senhas fictícias. |
| Gravar saldo e histórico juntos | Uma falha de gravação impede que a aplicação apresente uma movimentação como concluída. Saídas antigas de versões anteriores exigem reconciliação própria, se houver divergências. |
