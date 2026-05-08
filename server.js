/* =========================
   IMPORTS
========================= */

const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

/* =========================
   APP
========================= */

const app = express();

/* =========================
   MIDDLEWARES
========================= */

app.use(cors());

app.use(express.json());

app.use(logger);

/* =========================
   ROTA PRINCIPAL
========================= */

app.get('/', (req, res) => {

    res.json({

        sucesso: true,

        mensagem: '🔥 Bem-vindo à API do Bumba Grill!'

    });

});

/* =========================
   ROTAS
========================= */

const rotasCategorias = require('./routes/categorias');

const rotasProdutos = require('./routes/produtos');

const rotasPedidos = require('./routes/pedidos');

/* =========================
   USAR ROTAS
========================= */

app.use('/api/categorias', rotasCategorias);

app.use('/api/produtos', rotasProdutos);

app.use('/api/pedidos', rotasPedidos);

/* =========================
   404
========================= */

app.use((req, res, next) => {

    res.status(404).json({

        sucesso:false,

        mensagem:`❌ Rota '${req.url}' não encontrada na API do Bumba Grill.`

    });

});

/* =========================
   ERROS
========================= */

app.use(errorHandler);

/* =========================
   PORTA
========================= */

const PORTA = 3000;

/* =========================
   SERVIDOR
========================= */

app.listen(PORTA, () => {

    console.log('');

    console.log('🌽 ====================================');

    console.log('🔥 API DO BUMBA GRILL INICIADA');

    console.log(`🚀 Servidor rodando em:`);

    console.log(`👉 http://localhost:${PORTA}`);

    console.log('🌽 ====================================');

    console.log('');

    console.log('📋 ROTAS DISPONÍVEIS');

    console.log('');

    console.log('📂 CATEGORIAS');

    console.log('GET    /api/categorias');

    console.log('POST   /api/categorias');

    console.log('PUT    /api/categorias/:id');

    console.log('DELETE /api/categorias/:id');

    console.log('');

    console.log('🍖 PRODUTOS');

    console.log('GET    /api/produtos');

    console.log('GET    /api/produtos/:id');

    console.log('POST   /api/produtos');

    console.log('PUT    /api/produtos/:id');

    console.log('DELETE /api/produtos/:id');

    console.log('');

    console.log('🛒 PEDIDOS');

    console.log('GET    /api/pedidos');

    console.log('GET    /api/pedidos/:id');

    console.log('POST   /api/pedidos');

    console.log('PUT    /api/pedidos/:id');

    console.log('DELETE /api/pedidos/:id');

    console.log('');

    console.log('💣 TESTE DE ERRO');

    console.log('GET    /api/produtos/erro-teste');

    console.log('');

});

/* =========================
   EXPORT
========================= */

module.exports = app;