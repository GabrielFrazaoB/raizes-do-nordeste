// cadastro, login e dados do usuario
// fica tudo salvo no localStorage, nao tem banco de dados

function pegarUsuariosCadastrados() {
    var dados = localStorage.getItem("usuariosCadastrados")
    if (dados != null) {
        return JSON.parse(dados)
    }
    return []
}

function salvarUsuariosCadastrados(lista) {
    localStorage.setItem("usuariosCadastrados", JSON.stringify(lista))
}

function cadastrarUsuario(nomeCompleto, email, senha, idUnidade, endereco) {
    var usuarios = pegarUsuariosCadastrados()

    var novoUsuario = {
        nome: nomeCompleto,
        email: email,
        senha: senha,
        idUnidade: idUnidade,
        endereco: endereco,
        pontos: 0,
        pedidos: []
    }

    usuarios[usuarios.length] = novoUsuario
    salvarUsuariosCadastrados(usuarios)

    return novoUsuario
}

// ve se ja tem cadastro com esse email
function verificarEmailExiste(email) {
    var usuarios = pegarUsuariosCadastrados()
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            return true
        }
    }
    return false
}

function fazerLogin(email, senha) {
    var usuarios = pegarUsuariosCadastrados()
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email && usuarios[i].senha == senha) {
            return usuarios[i]
        }
    }
    return null
}

function salvarUsuarioLogado(usuario) {
    localStorage.setItem("usuarioLogado", JSON.stringify(usuario))
}

function pegarUsuarioLogado() {
    var dados = localStorage.getItem("usuarioLogado")
    if (dados != null) {
        return JSON.parse(dados)
    }
    return null
}

// atualiza os dados do usuario logado (quando ganha ponto, faz pedido)
function atualizarUsuarioLogado(usuarioAtualizado) {
    salvarUsuarioLogado(usuarioAtualizado)

    var usuarios = pegarUsuariosCadastrados()
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == usuarioAtualizado.email) {
            usuarios[i] = usuarioAtualizado
        }
    }
    salvarUsuariosCadastrados(usuarios)
}

function fazerLogout() {
    localStorage.removeItem("usuarioLogado")
}

// se nao tiver logado manda pro login
function exigirLogin() {
    var usuario = pegarUsuarioLogado()
    if (usuario == null) {
        window.location.href = "login.html"
    }
    return usuario
}
