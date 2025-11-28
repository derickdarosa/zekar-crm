const db = require('../database/connection');

class LeadRepository {
  async findAll() {
    return await db('leads').select('*').orderBy('created_at', 'desc');
  }

  async findById(id) {
    return await db('leads').where({ id }).first();
  }

  async create(leadData) {
    const [id] = await db('leads').insert(leadData);
    return this.findById(id);
  }

  async update(id, leadData) {
    await db('leads').where({ id }).update({
      ...leadData,
      updated_at: new Date()
    });
    return this.findById(id);
  }

  async delete(id) {
    return await db('leads').where({ id }).delete();
  }

  async findByStatus(status) {
    return await db('leads').where({ status }).orderBy('created_at', 'desc');
  }

  async getStats() {
    const total = await db('leads').count('id as count').first();
    const byStatus = await db('leads')
      .select('status')
      .count('id as count')
      .groupBy('status');

    return {
      total: total.count,
      byStatus
    };
  }
}

module.exports = new LeadRepository();
