// dados do cardapio e das unidades
// pratos especial diferentes
// Lista das unidades
var unidades = [
    {
        id: "recife",
        nome: "Recife - PE",
        endereco: "Rua das Graças, 215",
        pratoEspecial: "vatapa"
    },
    {
        id: "brasilia",
        nome: "Brasilia - DF",
        endereco: "Quadra SQS 304, Bloco B",
        pratoEspecial: "sarapatel"
    },
    {
        id: "riodejaneiro",
        nome: "Rio de Janeiro - RJ",
        endereco: "Rua Voluntarios da Patria, 88",
        pratoEspecial: "bobo"
    },
    {
        id: "saopaulo",
        nome: "Sao Paulo - SP",
        endereco: "Rua Augusta, 1230",
        pratoEspecial: "tapioca"
    },
    {
        id: "balneario",
        nome: "Balneario Camboriu - SC",
        endereco: "Avenida Brasil, 540",
        pratoEspecial: "baiao"
    }
];

// Cardapio fixo
var cardapioFixo = [
    {
        id: "cuscuz",
        categoria: "pratos",
        nome: "Cuscuz Nordestino",
        descricao: "Servido com manteiga, ovos, queijo ou carne",
        preco: 28.90,
        imagem: "imagens/cuscuz.jpg"
    },
    {
        id: "carnedesol",
        categoria: "pratos",
        nome: "Carne de Sol com Macaxeira",
        descricao: "Carne de sol servida com mandioca cozida ou frita",
        preco: 39.90,
        imagem: "imagens/carnedesol.jpg"
    },
    {
        id: "pacoca",
        categoria: "pratos",
        nome: "Pacoca Nordestina",
        descricao: "Carne seca desfiada com farinha de mandioca",
        preco: 32.50,
        imagem: "imagens/pacoca.jpg"
    },
    {
        id: "acaraje",
        categoria: "pratos",
        nome: "Acaraje",
        descricao: "Bolinho de feijao-fradinho frito no dende, recheado com vatapa e camarao",
        preco: 24.00,
        imagem: "imagens/acaraje.jpg"
    },
    {
        id: "buchada",
        categoria: "pratos",
        nome: "Buchada de Bode",
        descricao: "Receita tradicional do sertao nordestino",
        preco: 36.00,
        imagem: "imagens/buchada.jpg"
    },
    {
        id: "canjica",
        categoria: "sobremesas",
        nome: "Canjica",
        descricao: "Doce cremoso de milho branco com leite e canela",
        preco: 12.00,
        imagem: "imagens/canjica.jpg"
    },
    {
        id: "bolomacaxeira",
        categoria: "sobremesas",
        nome: "Bolo de Macaxeira",
        descricao: "Bolo caseiro feito com mandioca",
        preco: 10.50,
        imagem: "imagens/bolomacaxeira.jpg"
    },
    {
        id: "cocada",
        categoria: "sobremesas",
        nome: "Cocada",
        descricao: "Doce de coco tradicional",
        preco: 8.00,
        imagem: "imagens/cocada.jpg"
    },
    {
        id: "cartola",
        categoria: "sobremesas",
        nome: "Cartola",
        descricao: "Banana frita com queijo, manteiga, acucar e canela",
        preco: 14.00,
        imagem: "imagens/cartola.jpg"
    },
    {
        id: "sucocaja",
        categoria: "bebidas",
        nome: "Suco de Caja",
        descricao: "Suco natural de caja",
        preco: 8.50,
        imagem: "imagens/sucocaja.jpg"
    },
    {
        id: "sucocupuacu",
        categoria: "bebidas",
        nome: "Suco de Cupuacu",
        descricao: "Suco natural de cupuacu",
        preco: 9.00,
        imagem: "imagens/sucocupuacu.jpg"
    },
    {
        id: "sucoumbu",
        categoria: "bebidas",
        nome: "Suco de Umbu",
        descricao: "Suco natural de umbu, fruta tipica do sertao",
        preco: 8.50,
        imagem: "imagens/sucoumbu.jpg"
    }
];

// Pratos especiais de cada unidade
var pratosEspeciais = {
    vatapa: {
        id: "vatapa",
        categoria: "pratos",
        nome: "Vatapa",
        descricao: "Creme feito com pao, leite de coco, amendoim, castanha e dende",
        preco: 34.00,
        imagem: "imagens/vatapa.jpg"
    },
    sarapatel: {
        id: "sarapatel",
        categoria: "pratos",
        nome: "Sarapatel",
        descricao: "Prato tradicional feito com miudos de porco ou carneiro",
        preco: 33.00,
        imagem: "imagens/sarapatel.jpg"
    },
    bobo: {
        id: "bobo",
        categoria: "pratos",
        nome: "Bobo de Camarao",
        descricao: "Creme de mandioca com camarao",
        preco: 42.00,
        imagem: "imagens/bobo.jpg"
    },
    tapioca: {
        id: "tapioca",
        categoria: "pratos",
        nome: "Tapioca",
        descricao: "Tapioca recheada, escolha o sabor com o atendente",
        preco: 18.00,
        imagem: "imagens/tapioca.jpg"
    },
    baiao: {
        id: "baiao",
        categoria: "pratos",
        nome: "Baiao de Dois",
        descricao: "Arroz com feijao-verde ou feijao-de-corda, queijo coalho e carne seca",
        preco: 31.00,
        imagem: "imagens/baiao.jpg"
    }
};

function montarCardapioDaUnidade(idUnidade) {
    var unidade = null
    for (var i = 0; i < unidades.length; i++) {
        if (unidades[i].id == idUnidade) {
            unidade = unidades[i]
        }
    }

    var cardapioCompleto = []
    for (var j = 0; j < cardapioFixo.length; j++) {
        cardapioCompleto[j] = cardapioFixo[j]
    }

    if (unidade != null) {
        var pratoDaUnidade = pratosEspeciais[unidade.pratoEspecial]
        if (pratoDaUnidade) {
            cardapioCompleto[cardapioCompleto.length] = pratoDaUnidade
        }
    }

    return cardapioCompleto
}

function buscarUnidadePorId(idUnidade) {
    for (var i = 0; i < unidades.length; i++) {
        if (unidades[i].id == idUnidade) {
            return unidades[i]
        }
    }
    return null
}

function buscarItemPorId(idItem) {
    for (var i = 0; i < cardapioFixo.length; i++) {
        if (cardapioFixo[i].id == idItem) {
            return cardapioFixo[i]
        }
    }
    for (var chave in pratosEspeciais) {
        if (pratosEspeciais[chave].id == idItem) {
            return pratosEspeciais[chave]
        }
    }
    return null
}