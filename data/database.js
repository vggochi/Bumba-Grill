let produtos = [

    // =====================================================
    // SALGADOS
    // =====================================================

    {
        categoriaId: 1,
        nome: "Cachorro Quente",
        descricao: "Cachorro quente completo com milho e batata palha",
        preco: 18,
        imagem: "https://cdn.casaeculinaria.com/wp-content/uploads/2024/04/26094147/cachorro-quente-paulista-4.webp"
    },

    {
        categoriaId: 1,
        nome: "Espetinho",
        descricao: "Espetinho de carne assado na brasa",
        preco: 15,
        imagem: "https://churrascooz.br/wp-content/uploads/2025/03/espetinho-de-capa.jpg",
        sabores: [
            "Frango",
            "Carne",
            "Coração",
            "Linguiça"
        ]
    },

    {
        categoriaId: 1,
        nome: "Pastel",
        descricao: "Pastel crocante recheado",
        preco: 14,
        imagem: "https://receitadofresorvice.com.br/wp-content/uploads/2023/05/Massa-de-Pastel-de-Feira.jpg",
        sabores: [
            "Queijo",
            "Pizza",
            "Carne",
            "Frango"
        ]
    },

    {
        categoriaId: 1,
        nome: "Milho Verde",
        descricao: "Milho cozido amanteigado",
        preco: 10,
        imagem: "https://static.itdg.com.br/images/640-400/43a724d52f362ddab4feb47207bcd4/milho-cozido.jpg"
    },

    {
        categoriaId: 1,
        nome: "Pamonha Salgada",
        descricao: "Pamonha cremosa salgada",
        preco: 13,
        imagem: "https://receitas.globo.com/foto/bc/9e/bc9e8d3f8f7f8a00.jpg"
    },

    {
        categoriaId: 1,
        nome: "Batata Frita",
        descricao: "Porção crocante de batata frita",
        preco: 16,
        imagem: "https://images.unsplash.com/photo-1576107232684-1279f390859f"
    },

    {
        categoriaId: 1,
        nome: "Mini Pizza",
        descricao: "Mini pizza artesanal de queijo",
        preco: 17,
        imagem: "https://guiadacozinha.com.br/wp-content/uploads/2018/07/minipizza-de-calabresa.jpg",
        sabores: [
            "Calabresa",
            "Frango",
            "Mussarela"
        ]
    },

    {
        categoriaId: 1,
        nome: "Hambúrguer Artesanal",
        descricao: "Hambúrguer artesanal na chapa",
        preco: 25,
        imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },

    {
        categoriaId: 1,
        nome: "Caldo de Mandioca",
        descricao: "Caldo quente e cremoso",
        preco: 14,
        imagem: "https://acarnequeomundoprefere.com.br/uploads/media/image/96443e85e23cf7e70029f1ec3f018f1.jpg"
    },

    {
        categoriaId: 1,
        nome: "Caldo Verde",
        descricao: "Caldo tradicional com couve",
        preco: 15,
        imagem: "https://receitas.gshow.globo.com/c/7w2MrJg7gwCyQgEBuTT07QfD0w=/0x0:1366x768/600x0/smart/filters:gifv():strip_icc()/s.glbimg.com/v1/AUTH.jpg"
    },

    // =====================================================
    // DOCES
    // =====================================================

    {
        categoriaId: 2,
        nome: "Canjica",
        descricao: "Canjica cremosa com leite condensado",
        preco: 12,
        imagem: "https://sabornomovimento.com.br/wp-content/uploads/2025/04/canjica-cremosa-500x500.jpg"
    },

    {
        categoriaId: 2,
        nome: "Maçã do Amor",
        descricao: "Maçã caramelizada tradicional",
        preco: 10,
        imagem: "https://www.receitasnestle.com.br/sites/default/files/srh_recipes/ffafcbf0de6033fdbe438d36a4f952d.jpg"
    },

    {
        categoriaId: 2,
        nome: "Pé de Moleque",
        descricao: "Doce típico de amendoim crocante",
        preco: 8,
        imagem: "https://www.sabornamesa.com.br/media/k2/items/cache/2f8923849b229f6a56af812afc6abd_XL.jpg"
    },

    {
        categoriaId: 2,
        nome: "Curau",
        descricao: "Curau cremoso de milho verde",
        preco: 11,
        imagem: "https://compactaprint.com.br/wp-content/uploads/2025/05/Curau-de-Milho-Verde-Receita-Cremosa-e-Tradicional.jpg"
    },

    {
        categoriaId: 2,
        nome: "Arroz Doce",
        descricao: "Arroz doce com leite condensado e canela",
        preco: 10,
        imagem: "https://www.receitasnestle.com.br/sites/default/files/styles/recipe_detail_desktop_new/public/srh_recipes/a3eabe90cbae91368a1775275c293c8.jpeg"
    },

    {
        categoriaId: 2,
        nome: "Churros",
        descricao: "Churros recheado com doce de leite",
        preco: 14,
        imagem: "https://static.itdg.com.br/images/640-400/b03af779c9b174ec71c88d54d232a7e/churros.jpg",
        sabores: [
            "Doce de Leite",
            "Chocolate",
            "Nutella"
        ]
    },

    {
        categoriaId: 2,
        nome: "Paçoca",
        descricao: "Paçoca tradicional de amendoim",
        preco: 5,
        imagem: "https://guiadacozinha.com.br/wp-content/uploads/2007/01/Pacoca-caseira-de-liquidificador.jpg"
    },

    {
        categoriaId: 2,
        nome: "Pipoca Doce",
        descricao: "Pipoca caramelizada crocante",
        preco: 9,
        imagem: "https://static.itdg.com.br/images/640-400/8af70f52ca49c210cc64a9783ab775f/pipoca-doce-2.jpg"
    },

    {
        categoriaId: 2,
        nome: "Bolo de Fubá",
        descricao: "Bolo fofinho tradicional junino",
        preco: 12,
        imagem: "https://p2.trrsf.com/image/fget/cf/942/530/images.terra.com/2023/01/15/2080173883-bolo-fuba-requeijao-cremoso.jpg"
    },

    {
        categoriaId: 2,
        nome: "Bolo de Milho",
        descricao: "Bolo cremoso de milho verde",
        preco: 13,
        imagem: "https://static.itdg.com.br/images/640-400/3417654fc8c1bcb2ff178749c458bf/shutterstock-1760209226-1.jpg"
    },

    {
        categoriaId: 2,
        nome: "Cocada",
        descricao: "Cocada cremosa artesanal",
        preco: 7,
        imagem: "https://www.nacozinhadabela.com.br/wp-content/uploads/2025/06/cocada-branca-acucarada.jpg"
    },

    {
        categoriaId: 2,
        nome: "Romeu e Julieta",
        descricao: "Queijo com goiabada artesanal",
        preco: 11,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDAf2ujq3JpQcvVl2rb1H0dkRU0qIoBZMfw&s"
    },

    {
        categoriaId: 2,
        nome: "Queijadinha",
        descricao: "Doce assado com coco e queijo",
        preco: 9,
        imagem: "https://www.portaluammi.com.br/app/uploads/2021/07/QUEIJADINHA-portal-menor-659x371-1.jpg"
    },

    {
        categoriaId: 2,
        nome: "Pudim",
        descricao: "Pudim de leite condensado",
        preco: 14,
        imagem: "https://www.seara.com.br/wp-content/uploads/2025/09/mobile-pudim-de-liquidificador.jpg"
    },

    // =====================================================
    // BEBIDAS
    // =====================================================

    {
        categoriaId: 3,
        nome: "Quentão",
        descricao: "Bebida quente tradicional junina",
        preco: 9,
        imagem: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b"
    },

    {
        categoriaId: 3,
        nome: "Chocolate Quente",
        descricao: "Chocolate quente cremoso",
        preco: 14,
        imagem: "https://www.nestleprofessional.com.br/sites/default/files/styles/np_recipe_detail/public/2022-06/chocolate-quente-dois-frades.png"
    },

    {
        categoriaId: 3,
        nome: "Refrigerante",
        descricao: "Lata 350ml gelada",
        preco: 7,
        imagem: "https://images.unsplash.com/photo-1581636625402-29b2a7040d5"
    },

    {
        categoriaId: 3,
        nome: "Suco Natural",
        descricao: "Suco natural refrescante",
        preco: 10,
        imagem: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b"
    },

    {
        categoriaId: 3,
        nome: "Café",
        descricao: "Café passado na hora",
        preco: 6,
        imagem: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
    },

    {
        categoriaId: 3,
        nome: "Capuccino",
        descricao: "Capuccino cremoso especial",
        preco: 13,
        imagem: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },

    {
        categoriaId: 3,
        nome: "Água",
        descricao: "Água mineral gelada",
        preco: 4,
        imagem: "https://www.pensamentoverde.com.br/wp-content/uploads/2024/08/240.jpg"
    }

];

module.exports = { produtos };