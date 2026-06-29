// carrinho de compras, cada usuario tem o seu salvo no navegador

function pegarChaveCarrinho() {
    var usuario = pegarUsuarioLogado()
    if (usuario != null) {
        return "carrinho_" + usuario.email
    }
    return "carrinho_visitante"
}

function pegarCarrinho() {
    var chave = pegarChaveCarrinho()
    var dados = localStorage.getItem(chave)
    if (dados != null) {
        return JSON.parse(dados)
    }
    return []
}

function salvarCarrinho(carrinho) {
    var chave = pegarChaveCarrinho()
    localStorage.setItem(chave, JSON.stringify(carrinho))
}

// adiciona 1 item, se ja tiver no carrinho so aumenta a quantidade
function adicionarNoCarrinho(idItem) {
    var carrinho = pegarCarrinho()
    var achou = false

    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].idItem == idItem) {
            carrinho[i].quantidade = carrinho[i].quantidade + 1
            achou = true
        }
    }

    if (achou == false) {
        carrinho[carrinho.length] = { idItem: idItem, quantidade: 1 }
    }

    salvarCarrinho(carrinho)
}

function diminuirDoCarrinho(idItem) {
    var carrinho = pegarCarrinho()
    var novoCarrinho = []

    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].idItem == idItem) {
            carrinho[i].quantidade = carrinho[i].quantidade - 1
            if (carrinho[i].quantidade > 0) {
                novoCarrinho[novoCarrinho.length] = carrinho[i]
            }
        } else {
            novoCarrinho[novoCarrinho.length] = carrinho[i]
        }
    }

    salvarCarrinho(novoCarrinho)
}

function pegarQuantidadeNoCarrinho(idItem) {
    var carrinho = pegarCarrinho()
    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].idItem == idItem) {
            return carrinho[i].quantidade
        }
    }
    return 0
}

function contarItensCarrinho() {
    var carrinho = pegarCarrinho()
    var total = 0
    for (var i = 0; i < carrinho.length; i++) {
        total = total + carrinho[i].quantidade
    }
    return total
}

function calcularTotalCarrinho() {
    var carrinho = pegarCarrinho()
    var total = 0

    for (var i = 0; i < carrinho.length; i++) {
        var item = buscarItemPorId(carrinho[i].idItem)
        if (item != null) {
            total = total + (item.preco * carrinho[i].quantidade)
        }
    }

    return total
}

function esvaziarCarrinho() {
    salvarCarrinho([])
}
