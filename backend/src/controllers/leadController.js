const leadService = require('../services/leadService');
const { validationResult } = require('express-validator');

class LeadController {
  async index(req, res) {
    try {
      const leads = await leadService.getAllLeads();
      return res.json(leads);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const lead = await leadService.getLeadById(parseInt(id));
      return res.json(lead);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      console.log('📝 Dados recebidos no body:', req.body);
      
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log('❌ Erros de validação:', errors.array());
        return res.status(400).json({ errors: errors.array() });
      }

      const lead = await leadService.createLead(req.body);
      return res.status(201).json(lead);
    } catch (error) {
      console.log('❌ Erro ao criar lead:', error.message);
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const lead = await leadService.updateLead(parseInt(id), req.body);
      return res.json(lead);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async destroy(req, res) {
    try {
      const { id } = req.params;
      await leadService.deleteLead(parseInt(id));
      return res.status(204).send();
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async byStatus(req, res) {
    try {
      const { status } = req.params;
      const leads = await leadService.getLeadsByStatus(status);
      return res.json(leads);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async stats(req, res) {
    try {
      const stats = await leadService.getDashboardStats();
      return res.json(stats);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new LeadController();
