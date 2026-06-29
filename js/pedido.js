// criacao do pedido e status de acompanhamento

var etapasDoPedido = ["confirmado", "preparo", "pronto", "caminho", "entregue"]

function pegarChavePedidoAtual() {
    var usuario = pegarUsuarioLogado()
    if (usuario != null) {
        return "pedidoAtual_" + usuario.email
    }
    return "pedidoAtual_visitante"
}

function criarNovoPedido(formaPagamento, tipoEntrega) {
    var carrinho = pegarCarrinho()
    var subtotal = calcularTotalCarrinho()
    var taxaAplicada = 0

    if (tipoEntrega == "endereco") {
        taxaAplicada = 6.00
    }

    var total = subtotal + taxaAplicada
    var numeroPedido = "RN" + Math.floor(Math.random() * 90000 + 10000)

    var pedido = {
        numero: numeroPedido,
        itens: carrinho,
        subtotal: subtotal,
        taxaEntrega: taxaAplicada,
        total: total,
        formaPagamento: formaPagamento,
        tipoEntrega: tipoEntrega,
        etapaAtual: 0,
        horaCriacao: new Date().getTime()
    }

    var chave = pegarChavePedidoAtual()
    localStorage.setItem(chave, JSON.stringify(pedido))

    // ganha 10 pontos por pedido
    var usuario = pegarUsuarioLogado()
    if (usuario != null) {
        usuario.pontos = usuario.pontos + 10
        atualizarUsuarioLogado(usuario)
    }

    esvaziarCarrinho()

    return pedido
}

function pegarPedidoAtual() {
    var chave = pegarChavePedidoAtual()
    var dados = localStorage.getItem(chave)
    if (dados != null) {
        return JSON.parse(dados)
    }
    return null
}

// vai avançando a etapa do pedido conforme passa o tempo (so de demonstracao mesmo)
function atualizarEtapaPedido() {
    var pedido = pegarPedidoAtual()
    if (pedido == null) {
        return null
    }

    if (pedido.etapaAtual >= etapasDoPedido.length - 1) {
        return pedido
    }

    var agora = new Date().getTime()
    var tempoPassado = agora - pedido.horaCriacao

    var etapaQueDeveriaEstar = Math.floor(tempoPassado / 8000)

    if (etapaQueDeveriaEstar > etapasDoPedido.length - 1) {
        etapaQueDeveriaEstar = etapasDoPedido.length - 1
    }

    if (etapaQueDeveriaEstar > pedido.etapaAtual) {
        pedido.etapaAtual = etapaQueDeveriaEstar
        var chave = pegarChavePedidoAtual()
        localStorage.setItem(chave, JSON.stringify(pedido))
    }

    return pedido
}
