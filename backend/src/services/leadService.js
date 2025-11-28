const leadRepository = require('../repositories/leadRepository');

class LeadService {
  async getAllLeads() {
    return await leadRepository.findAll();
  }

  async getLeadById(id) {
    const lead = await leadRepository.findById(id);
    if (!lead) {
      throw new Error('Lead não encontrado');
    }
    return lead;
  }

  async createLead(leadData) {
    const validStatuses = ['new', 'contacted', 'qualified', 'converted', 'lost'];
    
    if (leadData.status && !validStatuses.includes(leadData.status)) {
      throw new Error('Status inválido');
    }

    return await leadRepository.create({
      ...leadData,
      status: leadData.status || 'new'
    });
  }

  async updateLead(id, leadData) {
    await this.getLeadById(id); // Verifica se existe
    
    const validStatuses = ['new', 'contacted', 'qualified', 'converted', 'lost'];
    if (leadData.status && !validStatuses.includes(leadData.status)) {
      throw new Error('Status inválido');
    }

    return await leadRepository.update(id, leadData);
  }

  async deleteLead(id) {
    await this.getLeadById(id); // Verifica se existe
    return await leadRepository.delete(id);
  }

  async getLeadsByStatus(status) {
    const validStatuses = ['new', 'contacted', 'qualified', 'converted', 'lost'];
    if (!validStatuses.includes(status)) {
      throw new Error('Status inválido');
    }
    return await leadRepository.findByStatus(status);
  }

  async getDashboardStats() {
    return await leadRepository.getStats();
  }
}

module.exports = new LeadService();
