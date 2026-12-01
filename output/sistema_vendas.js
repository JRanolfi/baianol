var clientes = [];
var produtos = [];
var vendas = [];
var proximoCliente = 1;
var proximoProduto = 1;
var proximaVenda = 1;
function cadastrarCliente(nome, email, telefone) {
    var cliente = ({ "id": proximoCliente, "nome": nome, "email": email, "telefone": telefone });
    clientes.push(cliente);
    proximoCliente = (proximoCliente + 1);
    console.log("Cliente cadastrado:");
    console.log(cliente.nome);
    return cliente.id;
}
function cadastrarProduto(nome, preco, estoque) {
    var produto = ({ "id": proximoProduto, "nome": nome, "preco": preco, "estoque": estoque });
    produtos.push(produto);
    proximoProduto = (proximoProduto + 1);
    console.log("Produto cadastrado:");
    console.log(produto.nome);
    return produto.id;
}
function buscarCliente(id) {
    var indice = 0;
    while ((indice < clientes.length)) {
        if ((clientes[indice].id === id)) {
            return clientes[indice];
        }
        indice = (indice + 1);
    }
    return null;
}
function buscarProduto(id) {
    var indice = 0;
    while ((indice < produtos.length)) {
        if ((produtos[indice].id === id)) {
            return produtos[indice];
        }
        indice = (indice + 1);
    }
    return null;
}
function registrarVenda(clienteId, produtoId, quantidade) {
    var cliente = buscarCliente(clienteId);
    var produto = buscarProduto(produtoId);
    if ((cliente === null)) {
        console.log("Erro: cliente não encontrado.");
        return false;
    }
    if ((produto === null)) {
        console.log("Erro: produto não encontrado.");
        return false;
    }
    if ((quantidade < 1)) {
        console.log("Erro: quantidade inválida.");
        return false;
    }
    if ((produto.estoque < quantidade)) {
        console.log("Erro: estoque insuficiente.");
        return false;
    }
    var total = (produto.preco * quantidade);
    var venda = ({ "id": proximaVenda, "cliente": cliente.nome, "produto": produto.nome, "quantidade": quantidade, "total": total });
    vendas.push(venda);
    produto.estoque = (produto.estoque - quantidade);
    proximaVenda = (proximaVenda + 1);
    console.log("Venda registrada com sucesso!");
    console.log("Cliente:");
    console.log(venda.cliente);
    console.log("Produto:");
    console.log(venda.produto);
    console.log("Quantidade:");
    console.log(venda.quantidade);
    console.log("Total da venda:");
    console.log(venda.total);
    return true;
}
function listarClientes() {
    var indice = 0;
    console.log("=== CLIENTES CADASTRADOS ===");
    while ((indice < clientes.length)) {
        console.log(clientes[indice].nome);
        console.log(clientes[indice].email);
        indice = (indice + 1);
    }
}
function listarProdutos() {
    var indice = 0;
    console.log("=== PRODUTOS CADASTRADOS ===");
    while ((indice < produtos.length)) {
        console.log(produtos[indice].nome);
        console.log(produtos[indice].preco);
        console.log(produtos[indice].estoque);
        indice = (indice + 1);
    }
}
function listarVendas() {
    var indice = 0;
    console.log("=== HISTÓRICO DE VENDAS ===");
    while ((indice < vendas.length)) {
        console.log(vendas[indice].cliente);
        console.log(vendas[indice].produto);
        console.log(vendas[indice].total);
        indice = (indice + 1);
    }
}
cadastrarCliente("João Silva", "joao@email.com", "71999990000");
cadastrarCliente("Maria Santos", "maria@email.com", "71988880000");
cadastrarCliente("Pedro Oliveira", "pedro@email.com", "71977770000");
cadastrarProduto("Notebook", 3500, 10);
cadastrarProduto("Mouse", 80, 20);
cadastrarProduto("Teclado", 150, 15);
registrarVenda(1, 1, 2);
registrarVenda(2, 2, 3);
registrarVenda(3, 3, 2);
listarClientes();
listarProdutos();
listarVendas();