// =============================================================
// routes/pedidos.js — Rotas de Pedidos Bumba Grill
// =============================================================

const express = require('express');

const router = express.Router();

const supabase = require('../data/supabase');

/* ============================================================
   [GET] LISTAR PEDIDOS
============================================================ */
// GET /api/pedidos

router.get('/', async (req, res, next) => {

    try {

        const { data, error } = await supabase

            .from('pedidos')

            .select('*')

            .order('id', { ascending:false });

        if(error){

            throw error;

        }

        res.json({

            sucesso:true,

            total:data.length,

            pedidos:data

        });

    }

    catch(err){

        next(err);

    }

});

/* ============================================================
   [GET] PEDIDO POR ID
============================================================ */
// GET /api/pedidos/:id

router.get('/:id', async (req, res, next) => {

    try {

        const { data, error } = await supabase

            .from('pedidos')

            .select('*')

            .eq('id', req.params.id)

            .single();

        if(error){

            throw error;

        }

        if(!data){

            return res.status(404).json({

                sucesso:false,

                mensagem:'❌ Pedido não encontrado.'

            });

        }

        res.json({

            sucesso:true,

            pedido:data

        });

    }

    catch(err){

        next(err);

    }

});

/* ============================================================
   [POST] CRIAR PEDIDO
============================================================ */
// POST /api/pedidos

router.post('/', async (req, res, next) => {

    try {

        const {

            cliente,
            itens,
            total,
            pagamento,
            status

        } = req.body;

        if(!cliente || !itens || !total){

            return res.status(400).json({

                sucesso:false,

                mensagem:'⚠ Dados obrigatórios não enviados.'

            });

        }

        const { data, error } = await supabase

            .from('pedidos')

            .insert([{

                cliente,
                itens,
                total,
                pagamento,
                status: status || 'Em preparo'

            }])

            .select();

        if(error){

            throw error;

        }

        res.status(201).json({

            sucesso:true,

            mensagem:'🔥 Pedido recebido com sucesso!',

            pedido:data[0]

        });

    }

    catch(err){

        next(err);

    }

});

/* ============================================================
   [PUT] ATUALIZAR STATUS
============================================================ */
// PUT /api/pedidos/:id

router.put('/:id', async (req, res, next) => {

    try {

        const {

            status

        } = req.body;

        const { data, error } = await supabase

            .from('pedidos')

            .update({

                status

            })

            .eq('id', req.params.id)

            .select();

        if(error){

            throw error;

        }

        res.json({

            sucesso:true,

            mensagem:'📦 Status atualizado.',

            pedido:data[0]

        });

    }

    catch(err){

        next(err);

    }

});

/* ============================================================
   [DELETE] DELETAR PEDIDO
============================================================ */
// DELETE /api/pedidos/:id

router.delete('/:id', async (req, res, next) => {

    try {

        const { error } = await supabase

            .from('pedidos')

            .delete()

            .eq('id', req.params.id);

        if(error){

            throw error;

        }

        res.json({

            sucesso:true,

            mensagem:'🗑 Pedido removido com sucesso.'

        });

    }

    catch(err){

        next(err);

    }

});

/* ============================================================
   EXPORT
============================================================ */

module.exports = router;