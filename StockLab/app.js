/* StockLab v1.5 - cenário fictício para continuidade de projeto. */
(() => {
  "use strict";
  const KEY = "stocklab.demo.v14";
  const initialData = () => ({
    products: [
      {
        id: 1,
        name: "Notebook Slim 14",
        sku: "INF-101",
        category: "Informática",
        price: 2899.9,
        stock: 7,
      },
      {
        id: 2,
        name: "Mouse sem fio Pro",
        sku: "ACE-202",
        category: "Acessórios",
        price: 89.9,
        stock: 3,
      },
      {
        id: 3,
        name: "Teclado compacto",
        sku: "ACE-203",
        category: "Acessórios",
        price: 159.9,
        stock: 12,
      },
      {
        id: 4,
        name: "Caderno executivo A5",
        sku: "ESC-104",
        category: "Escritório",
        price: 27.5,
        stock: 4,
      },
      {
        id: 5,
        name: "Monitor LED 24",
        sku: "INF-105",
        category: "Informática",
        price: 829.0,
        stock: 2,
      },
      {
        id: 6,
        name: "Caneta gel azul",
        sku: "ESC-106",
        category: "Escritório",
        price: 7.9,
        stock: 28,
      },
      {
        id: 7,
        name: "Hub USB-C",
        sku: "ACE-207",
        category: "Acessórios",
        price: 119.0,
        stock: 5,
      },
      {
        id: 8,
        name: "Webcam Full HD",
        sku: "INF-108",
        category: "Informática",
        price: 249.0,
        stock: 0,
      },
    ],
    movements: [
      {
        id: 1,
        product: "Mouse sem fio Pro",
        type: "saida",
        quantity: 2,
        note: "Venda balcão",
        date: "2026-11-18T10:05:00",
      },
      {
        id: 2,
        product: "Caneta gel azul",
        type: "entrada",
        quantity: 12,
        note: "Reposição",
        date: "2026-11-18T11:20:00",
      },
      {
        id: 3,
        product: "Monitor LED 24",
        type: "saida",
        quantity: 1,
        note: "Pedido 387",
        date: "2026-11-19T14:40:00",
      },
    ],
  });
  const $ = (id) => document.getElementById(id);
  const money = (n) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const number = (n) => Number(n).toLocaleString("pt-BR");
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  let data;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    data = saved?.products && saved?.movements ? saved : initialData();
  } catch {
    data = initialData();
  }
  const persist = (nextData = data) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(nextData));
      return true;
    } catch {
      notify("O navegador não conseguiu salvar os dados localmente.");
      return false;
    }
  };
  const initialAccounts = [
    { name: "Ana Souza", username: "gerente@stocklab.test", password: "demo123", role: "Gerente", active: true },
    { name: "Marina Costa", username: "funcionario@stocklab.test", password: "demo123", role: "Funcionário", active: true },
    { name: "Bruno Alves", username: "inativo@stocklab.test", password: "demo123", role: "Funcionário", active: false },
  ];
  const DEMO_SESSION_KEY = "stocklab.demo.login";
  const DEMO_ACCOUNTS_KEY = "stocklab.demo.accounts";
  let demoAccounts = readAccounts();
  let session = null;

  function readAccounts() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_ACCOUNTS_KEY));
      if (Array.isArray(saved)) return saved;
    } catch {
      // Use as contas iniciais quando o armazenamento estiver indisponível.
    }
    return initialAccounts;
  }

  function saveAccounts(accounts) {
    try {
      localStorage.setItem(DEMO_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      notify("O navegador não conseguiu salvar as contas.");
      return false;
    }
    demoAccounts = accounts;
    session = demoAccounts.find((account) => account.username === session.username);
    return true;
  }

  function rememberSession(username) {
    try {
      if (username) localStorage.setItem(DEMO_SESSION_KEY, username);
      else localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // O login ainda funciona em memória quando o armazenamento está indisponível.
    }
  }

  function showPassword(visible) {
    $("login-password").type = visible ? "text" : "password";
    $("password-toggle").textContent = visible ? "Ocultar" : "Mostrar";
    $("password-toggle").setAttribute("aria-pressed", String(visible));
  }

  const canManageProducts = () => session?.role === "Gerente";

  function login(event) {
    event.preventDefault();
    const username = $("login-user").value.trim().toLowerCase();
    const password = $("login-password").value;
    const error = $("login-error");
    if (!username || !password.trim()) {
      error.textContent = "Informe o e-mail e a senha.";
      $(username ? "login-password" : "login-user").focus();
      return;
    }
    if ($("login-user").validity.typeMismatch) {
      error.textContent = "Informe um e-mail válido.";
      $("login-user").focus();
      return;
    }
    const account = demoAccounts.find((item) => item.username === username);
    if (!account || account.password !== password) {
      error.textContent = "E-mail ou senha inválidos.";
      $("login-password").focus();
      return;
    }
    if (!account.active) {
      error.textContent = "Esta conta está inativa.";
      $("login-user").focus();
      return;
    }
    rememberSession($("login-remember").checked ? account.username : null);
    error.textContent = "";
    enterStockLab(account);
  }

  function enterStockLab(account) {
    session = account;
    showPassword(false);
    $("login-form").reset();
    $("login-screen").classList.add("hidden");
    $("stocklab-app").classList.remove("hidden");
    $("session-profile").textContent = `${account.name} · ${account.role}`;
    $("accounts-nav").classList.toggle("hidden", !canManageProducts());
    $("reset-btn").classList.toggle("hidden", !canManageProducts());
    tab("inicio");
    $("page-title").focus();
  }

  function logout() {
    session = null;
    rememberSession(null);
    $("account-create").reset();
    $("account-password-form").reset();
    $("account-create-message").textContent = "";
    $("account-search").value = "";
    clearTemporaryPassword();
    $("session-profile").textContent = "";
    $("stocklab-app").classList.add("hidden");
    $("login-screen").classList.remove("hidden");
    $("login-user").focus();
  }

  let currentTab = "inicio";
  let notificationTimer;
  function notify(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => el.classList.remove("visible"), 3500);
  }
  function tab(name) {
    if (!session || (name === "contas" && !canManageProducts())) return;
    clearTemporaryPassword();
    $("stock-actions").classList.toggle("hidden", name === "contas" || name === "minha-conta");
    currentTab = name;
    for (const b of document.querySelectorAll(".nav-link"))
      b.classList.toggle("active", b.dataset.tab === name);
    for (const s of document.querySelectorAll(".tab-content"))
      s.classList.toggle("hidden", s.id !== `tab-${name}`);
    const titles = {
      inicio: [
        "Visão geral",
        "Visão geral do estoque",
        "Acompanhe os produtos, o saldo disponível e as últimas movimentações.",
      ],
      produtos: [
        "Produtos",
        "Catálogo de produtos",
        "Cadastre e mantenha as informações dos itens comercializados.",
      ],
      alertas: [
        "Alertas",
        "Alertas de estoque",
        "Identifique os produtos que precisam de reposição.",
      ],
      movimentacoes: [
        "Movimentações",
        "Entradas e saídas",
        "Consulte o histórico de movimentações e registre novas operações.",
      ],
      contas: ["Gestão de contas", "Gestão de contas", "Crie contas, gerencie acessos e acompanhe os perfis da equipe."],
      "minha-conta": ["Minha conta", "Minha conta", "Consulte os dados de acesso e troque sua senha."],
      sobre: [
        "Sobre o sistema",
        "Conheça o StockLab",
        "Informações para a equipe responsável pela evolução desta solução.",
      ],
    };
    const [crumb, title, desc] = titles[name];
    $("crumb").textContent = crumb;
    $("page-title").textContent = title;
    $("page-description").textContent = desc;
    render();
    if (name === "contas") renderAccounts();
    if (name === "minha-conta") renderMyAccount();
  }

  function renderAccounts() {
    if (!canManageProducts()) return;
    const query = $("account-search").value.trim().toLowerCase();
    $("accounts-total").textContent = demoAccounts.length;
    $("accounts-active").textContent = demoAccounts.filter((account) => account.active).length;
    $("accounts-employees").textContent = demoAccounts.filter((account) => account.role === "Funcionário").length;
    const results = demoAccounts.filter((account) =>
      account.name.toLowerCase().includes(query) || account.username.includes(query),
    );
    $("accounts-table").innerHTML = results.map((account) => {
      let actions = "Acesso inativo";
      if (account.username === session.username) {
        actions = "Minha conta";
      } else if (account.active) {
        actions = `<div class="table-actions"><button type="button" data-account-action="reset" data-account-email="${escape(account.username)}">Redefinir senha</button><button type="button" class="danger" data-account-action="deactivate" data-account-email="${escape(account.username)}">Inativar conta</button></div>`;
      }
      return `<tr><td><strong>${escape(account.name)}</strong><small>${escape(account.username)}</small></td><td>${escape(account.role)}</td><td><span class="state-badge ${account.active ? "good" : "zero"}">${account.active ? "Ativa" : "Inativa"}</span></td><td>${actions}</td></tr>`;
    }).join("") || '<tr><td colspan="4">Nenhuma conta encontrada.</td></tr>';
  }

  function renderMyAccount() {
    $("my-account-name").textContent = session.name;
    $("my-account-email").textContent = session.username;
    $("my-account-role").textContent = session.role;
  }

  function temporaryPassword() {
    const random = crypto.getRandomValues(new Uint32Array(2));
    return `SL-${random[0].toString(36)}-${random[1].toString(36)}`;
  }

  function clearTemporaryPassword() {
    $("temporary-account").textContent = "";
    $("temporary-password").textContent = "";
    $("temporary-password-panel").classList.add("hidden");
  }

  function showTemporaryPassword(account) {
    $("temporary-account").textContent = account.username;
    $("temporary-password").textContent = account.password;
    $("temporary-password-panel").classList.remove("hidden");
  }

  function createAccount(event) {
    event.preventDefault();
    if (!canManageProducts()) return;
    clearTemporaryPassword();
    const name = $("account-name").value.trim();
    const username = $("account-email").value.trim().toLowerCase();
    const role = $("account-role").value;
    const message = $("account-create-message");
    if (!name || !username || !$("account-email").validity.valid ||
        !["Gerente", "Funcionário"].includes(role)) {
      message.textContent = "Preencha o nome, o e-mail e o perfil.";
      return;
    }
    if (demoAccounts.some((account) => account.username === username)) {
      message.textContent = "Já existe uma conta com esse e-mail.";
      return;
    }
    const account = { name, username, role, password: temporaryPassword(), active: true };
    if (!saveAccounts([...demoAccounts, account])) return;
    event.currentTarget.reset();
    message.textContent = "Conta criada. Entregue a senha temporária ao usuário.";
    showTemporaryPassword(account);
    renderAccounts();
  }

  function manageAccount(event) {
    const button = event.target.closest("[data-account-action]");
    if (!button || !canManageProducts()) return;
    const { accountAction, accountEmail } = button.dataset;
    const account = demoAccounts.find((item) => item.username === accountEmail);
    if (!account?.active || account === session) return;
    clearTemporaryPassword();
    const reset = accountAction === "reset";
    if (!confirm(`${reset ? "Redefinir a senha de" : "Inativar a conta de"} ${account.name}?`)) return;
    const updated = reset ? { ...account, password: temporaryPassword() } : { ...account, active: false };
    if (!saveAccounts(demoAccounts.map((item) => item === account ? updated : item))) return;
    if (reset) showTemporaryPassword(updated);
    renderAccounts();
    notify(reset ? "Senha redefinida." : "Conta inativada.");
  }

  function changeOwnPassword(event) {
    event.preventDefault();
    if (!session) return;
    const message = $("account-password-message");
    const current = $("account-current-password").value;
    const password = $("account-new-password").value;
    const confirmation = $("account-confirm-password").value;
    if (current !== session.password) {
      message.textContent = "A senha atual está incorreta.";
      return;
    }
    if (!password.trim() || password !== confirmation) {
      message.textContent = "Preencha e confirme a nova senha.";
      return;
    }
    const accounts = demoAccounts.map((account) => account === session ? { ...account, password } : account);
    if (!saveAccounts(accounts)) return;
    event.currentTarget.reset();
    message.textContent = "Senha atualizada.";
  }

  const LOW_STOCK_LIMIT = 5;
  const status = (p) =>
    p.inactive
      ? ["Inativo", "zero"]
      : p.stock === 0
        ? ["Sem estoque", "zero"]
        : p.stock < LOW_STOCK_LIMIT
          ? ["Estoque baixo", "low"]
          : ["Disponível", "good"];
  function render() {
    $("metric-products").textContent = number(data.products.length);
    $("metric-units").textContent = number(
      data.products.reduce((sum, p) => sum + p.stock, 0),
    );
    $("metric-value").textContent = money(
      data.products.reduce((sum, p) => sum + p.price, 0),
    );
    const low = stockAlerts();
    const zeroCount = low.filter((p) => p.stock === 0).length;
    $("metric-alerts").textContent = number(low.length);
    $("metric-stock-low").textContent = number(low.length - zeroCount);
    $("metric-stock-zero").textContent = number(zeroCount);
    renderAlerts(low);
    $("low-stock-list").innerHTML = low.length
      ? low
          .map(
            (p) =>
              `<div class="item-row"><div><div class="item-name">${escape(p.name)}</div><div class="item-sub">${escape(p.sku)} · ${escape(p.category)}</div></div><span class="qty-tag">${number(p.stock)} unidade(s)</span></div>`,
          )
          .join("")
      : '<div class="empty">Nenhum produto em atenção neste momento.</div>';
    const latest = [...data.movements].reverse().slice(0, 4);
    $("recent-movements").innerHTML = latest.length
      ? latest
          .map(
            (m) =>
              `<div class="item-row"><div class="movement-meta"><span class="movement-type ${m.type === "saida" ? "saida" : ""}">${m.type === "saida" ? "↗" : "↙"}</span><div><div class="item-name">${escape(m.product)}</div><div class="item-sub">${m.type === "saida" ? "Saída" : "Entrada"} · ${new Date(m.date).toLocaleDateString("pt-BR")}</div></div></div><strong>${m.type === "saida" ? "-" : "+"}${number(m.quantity)}</strong></div>`,
          )
          .join("")
      : '<div class="empty">Ainda não há movimentações registradas.</div>';
    renderProducts();
    renderMovements();
  }
  function stockAlerts() {
    return data.products
      .filter((p) => !p.inactive && p.stock < LOW_STOCK_LIMIT)
      .sort((a, b) => a.stock - b.stock);
  }
  function renderAlerts(products) {
    const filter = $("alert-filter").value;
    const alerts = products.filter((p) => !filter || status(p)[1] === filter);
    $("alert-summary").textContent =
      `Exibindo ${alerts.length} de ${products.length} produto(s) em alerta`;
    $("alert-table").innerHTML = alerts.length
      ? alerts.map((p) => {
          const [label, badgeClass] = status(p);
          return `<tr><td><strong>${escape(p.name)}</strong><small>${escape(p.sku)}</small></td><td>${escape(p.category)}</td><td>${number(p.stock)}</td><td><span class="state-badge ${badgeClass}">${label}</span></td></tr>`;
        }).join("")
      : '<tr><td colspan="4">Nenhum produto em alerta para esta situação.</td></tr>';
  }
  function filtered() {
    const query = $("search-input").value.trim();
    const cat = $("category-filter").value;
    const stockFilter = $("product-stock-filter").value;
    return data.products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!stockFilter || (!p.inactive && status(p)[1] === stockFilter)) &&
        (!query || p.name.includes(query) || p.sku.includes(query)),
    );
  }
  function renderProducts() {
    let products = filtered();
    $("table-summary").textContent =
      `Exibindo ${products.length} de ${data.products.length} produto(s)`;
    $("product-table").innerHTML = products.length
      ? products
          .map((p) => {
            const [s, c] = status(p);
            let actions = "—";
            if (canManageProducts()) actions = p.inactive
              ? `<div class="table-actions"><button type="button" data-toggle-active="${p.id}">Reativar</button></div>`
              : `<div class="table-actions"><button type="button" data-edit="${p.id}">Editar</button><button type="button" class="danger" data-toggle-active="${p.id}">Inativar</button></div>`;
            return `<tr><td><strong>${escape(p.name)}</strong><small>${escape(p.sku)}</small></td><td>${escape(p.category)}</td><td>${money(p.price)}</td><td>${number(p.stock)}</td><td><span class="state-badge ${c}">${s}</span></td><td>${actions}</td></tr>`;
          })
          .join("")
      : '<tr><td colspan="6" style="text-align:center;padding:35px">Nenhum produto encontrado.</td></tr>';
  }
  function renderMovements() {
    $("movement-table").innerHTML = data.movements.length
      ? [...data.movements]
          .reverse()
          .map(
            (m) =>
              `<tr><td>${new Date(m.date).toLocaleString("pt-BR")}</td><td><strong>${escape(m.product)}</strong></td><td><span class="state-badge ${m.type === "entrada" ? "good" : "low"}">${m.type === "entrada" ? "Entrada" : "Saída"}</span></td><td>${number(m.quantity)}</td><td>${escape(m.note || "—")}</td></tr>`,
          )
          .join("")
      : '<tr><td colspan="5">Nenhuma movimentação registrada.</td></tr>';
  }
  const confirmation = document.createElement("dialog");
  confirmation.className = "dialog";
  confirmation.setAttribute("aria-labelledby", "confirmation-title");
  confirmation.setAttribute("aria-describedby", "confirmation-description");
  confirmation.innerHTML = `
    <form method="dialog" class="dialog-inner">
      <div class="dialog-top"><h2 id="confirmation-title"></h2></div>
      <p id="confirmation-description"></p>
      <div class="item-row">
        <div><div class="item-name"></div><div class="item-sub"></div></div>
      </div>
      <div class="dialog-actions">
        <button class="button ghost" value="cancel" autofocus>Cancelar</button>
        <button class="button primary" value="confirm"></button>
      </div>
    </form>`;
  document.body.append(confirmation);

  function confirmProductAction(product, title, description, button, onConfirm) {
    $("confirmation-title").textContent = title;
    $("confirmation-description").textContent = description;
    confirmation.querySelector(".item-name").textContent = product.name;
    confirmation.querySelector(".item-sub").textContent = `Código: ${product.sku}`;
    confirmation.querySelector('[value="confirm"]').textContent = button;
    confirmation.returnValue = "";
    confirmation.addEventListener("close", () => {
      if (confirmation.returnValue === "confirm") onConfirm();
    }, { once: true });
    confirmation.showModal();
  }

  function updateProduct(id, changes) {
    if (!data.products.some((p) => p.id === id)) return false;
    const nextData = {
      ...data,
      products: data.products.map((p) => p.id === id ? { ...p, ...changes } : p),
    };
    if (!persist(nextData)) return false;
    data = nextData;
    render();
    return true;
  }

  function openProduct(id) {
    if (!session || (id && !canManageProducts())) return;
    const p = data.products.find((x) => x.id === id);
    if (id && (!p || p.inactive)) return;
    $("product-form").reset();
    $("product-dialog-title").textContent = p
      ? "Editar produto"
      : "Novo produto";
    $("product-id").value = p?.id ?? "";
    $("input-name").value = p?.name ?? "";
    $("input-sku").value = p?.sku ?? "";
    $("input-category").value = p?.category ?? "Informática";
    $("input-price").value = p?.price ?? "";
    $("input-stock").value = p?.stock ?? "";
    $("product-dialog").showModal();
  }
  function saveProduct(event) {
    event.preventDefault();
    const id = Number($("product-id").value);
    if (!session || (id && !canManageProducts())) return;
    const name = $("input-name").value.trim(),
      sku = $("input-sku").value.trim(),
      category = $("input-category").value,
      price = Number($("input-price").value),
      stock = Number($("input-stock").value);
    if (
      !name ||
      !sku ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      notify("Revise os campos do produto.");
      return;
    }
    if (id) {
      const product = data.products.find((p) => p.id === id);
      if (!product || product.inactive) return;
      confirmProductAction(
        product,
        "Salvar alterações?",
        "Confirme as alterações feitas neste produto.",
        "Salvar alterações",
        () => {
          if (!updateProduct(id, { name, sku, category, price, stock })) return;
          $("product-dialog").close();
          notify("Produto atualizado.");
        },
      );
      return;
    }
    data.products.push({
      id: Math.max(0, ...data.products.map((p) => p.id)) + 1,
      name,
      sku,
      category,
      price,
      stock,
    });
    persist();
    render();
    $("product-dialog").close();
    notify("Produto cadastrado.");
  }
  function toggleProductActive(id) {
    if (!canManageProducts()) return;
    const product = data.products.find((p) => p.id === id);
    if (!product) return;
    const inactive = !product.inactive;
    const action = inactive ? "Inativar produto" : "Reativar produto";
    const description = inactive
      ? "O produto continuará no catálogo e sairá da lista de novas movimentações."
      : "O produto voltará a ficar disponível para edição e novas movimentações.";
    confirmProductAction(product, `${action}?`, description, action, () => {
      if (updateProduct(id, { inactive })) {
        notify(inactive ? "Produto inativado." : "Produto reativado.");
      }
    });
  }
  function openMovement() {
    const products = data.products.filter((p) => !p.inactive);
    if (!products.length) {
      notify("Cadastre um produto ativo antes de movimentar.");
      return;
    }
    $("movement-form").reset();
    $("move-product").innerHTML = products
      .map(
        (p) =>
          `<option value="${p.id}">${escape(p.name)} · ${escape(p.sku)}</option>`,
      )
      .join("");
    $("movement-dialog").showModal();
  }
  function saveMovement(event) {
    event.preventDefault();
    const id = Number($("move-product").value),
      type = $("move-type").value,
      quantity = Number($("move-quantity").value),
      note = $("move-note").value.trim(),
      p = data.products.find((x) => x.id === id);
    if (
      !p ||
      p.inactive ||
      (type !== "entrada" && type !== "saida") ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      notify("Verifique os dados da movimentação.");
      return;
    }
    if (type === "saida" && quantity > p.stock) {
      notify("A quantidade solicitada supera o estoque disponível.");
      return;
    }
    const stock = type === "saida" ? p.stock - quantity : p.stock + quantity;
    const movement = {
      id: Math.max(0, ...data.movements.map((m) => m.id)) + 1,
      product: p.name,
      type,
      quantity,
      note,
      date: new Date().toISOString(),
    };
    const nextData = {
      ...data,
      products: data.products.map((product) =>
        product.id === id ? { ...product, stock } : product,
      ),
      movements: [...data.movements, movement],
    };
    if (!persist(nextData)) return;
    data = nextData;
    render();
    $("movement-dialog").close();
    notify("Movimentação registrada com sucesso.");
  }
  function exportCsv() {
    const header = ["Código", "Nome", "Categoria", "Preço", "Estoque"];
    const lines = filtered().map((p) => [
      p.sku,
      p.name,
      p.category,
      p.price,
      p.stock,
    ]);
    const csv = [header, ...lines]
      .map((a) =>
        a
          .map((value) => '"' + String(value).replace(/"/g, '""') + '"')
          .join(";"),
      )
      .join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "stocklab-produtos.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    notify("Exportação concluída.");
  }
  document
    .querySelectorAll(".nav-link")
    .forEach((b) => b.addEventListener("click", () => tab(b.dataset.tab)));
  document
    .querySelectorAll("[data-open-tab]")
    .forEach((b) => b.addEventListener("click", () => tab(b.dataset.openTab)));
  document
    .querySelectorAll("[data-close]")
    .forEach((b) =>
      b.addEventListener("click", () => $(b.dataset.close).close()),
    );
  $("account-search").addEventListener("input", renderAccounts);
  $("accounts-table").addEventListener("click", manageAccount);
  $("account-create").addEventListener("submit", createAccount);
  $("account-password-form").addEventListener("submit", changeOwnPassword);
  $("account-password-form").addEventListener("reset", () => {
    $("account-password-message").textContent = "";
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== DEMO_ACCOUNTS_KEY) return;
    demoAccounts = readAccounts();
    if (!session) return;
    const account = demoAccounts.find((item) => item.username === session.username);
    if (!account?.active || account.password !== session.password) {
      logout();
      return;
    }
    session = account;
    if (currentTab === "contas") renderAccounts();
  });
  $("login-form").addEventListener("submit", login);
  $("logout-btn").addEventListener("click", logout);
  $("password-toggle").addEventListener("click", () => {
    showPassword($("login-password").type === "password");
  });
  $("login-contact").addEventListener("click", () => {
    $("login-help").open = true;
    $("login-help").querySelector("summary").focus();
  });
  $("add-btn").addEventListener("click", () => openProduct());
  $("product-form").addEventListener("submit", saveProduct);
  $("product-table").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit]"),
      toggle = e.target.closest("[data-toggle-active]");
    if (edit) openProduct(Number(edit.dataset.edit));
    if (toggle) toggleProductActive(Number(toggle.dataset.toggleActive));
  });
  $("alert-filter").addEventListener("change", () => renderAlerts(stockAlerts()));
  $("search-input").addEventListener("input", renderProducts);
  $("category-filter").addEventListener("change", renderProducts);
  $("product-stock-filter").addEventListener("change", renderProducts);
  $("move-btn").addEventListener("click", openMovement);
  $("movement-form").addEventListener("submit", saveMovement);
  $("export-btn").addEventListener("click", exportCsv);
  $("reset-btn").addEventListener("click", () => {
    if (!canManageProducts()) return;
    if (
      confirm(
        "Restaurar os dados iniciais da demonstração? As alterações feitas neste navegador serão perdidas.",
      )
    ) {
      data = initialData();
      persist();
      $("search-input").value = "";
      $("category-filter").value = "";
      $("product-stock-filter").value = "";
      $("alert-filter").value = "";
      render();
      notify("Dados da demonstração restaurados.");
    }
  });
  let rememberedUsername;
  try {
    rememberedUsername = localStorage.getItem(DEMO_SESSION_KEY);
  } catch {
    rememberedUsername = null;
  }
  const rememberedAccount = demoAccounts.find((account) =>
    account.active && account.username === rememberedUsername,
  );
  if (rememberedAccount) enterStockLab(rememberedAccount);
})();
