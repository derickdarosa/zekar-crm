const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const leadValidation = require('../validators/leadValidator');

// GET /api/leads - Listar todos os leads
router.get('/', leadController.index);

// GET /api/leads/stats - Estatísticas do dashboard
router.get('/stats', leadController.stats);

// GET /api/leads/status/:status - Filtrar por status
router.get('/status/:status', leadController.byStatus);

// GET /api/leads/:id - Buscar lead por ID
router.get('/:id', leadController.show);

// POST /api/leads - Criar novo lead
router.post('/', leadValidation.create, leadController.store);

// PUT /api/leads/:id - Atualizar lead
router.put('/:id', leadValidation.update, leadController.update);

// DELETE /api/leads/:id - Deletar lead
router.delete('/:id', leadController.destroy);

module.exports = router;
