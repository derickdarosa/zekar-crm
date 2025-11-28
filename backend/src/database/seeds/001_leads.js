/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  await knex('leads').del();
  
  await knex('leads').insert([
    {
      name: 'João Silva',
      phone: '(11) 98765-4321',
      captured_at: new Date('2024-01-15'),
      niche: 'Tecnologia',
      city: 'São Paulo',
      state: 'SP',
      website: 'https://techsolutions.com.br',
      status: 'new',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Maria Santos',
      phone: '(21) 97654-3210',
      captured_at: new Date('2024-01-18'),
      niche: 'E-commerce',
      city: 'Rio de Janeiro',
      state: 'RJ',
      website: 'https://startup.io',
      status: 'contacted',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Pedro Oliveira',
      phone: '(31) 96543-2109',
      captured_at: new Date('2024-01-20'),
      niche: 'Consultoria',
      city: 'Belo Horizonte',
      state: 'MG',
      status: 'qualified',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Ana Costa',
      phone: '(41) 95432-1098',
      captured_at: new Date('2024-01-22'),
      niche: 'Moda',
      city: 'Curitiba',
      state: 'PR',
      website: 'https://boutique.com.br',
      status: 'converted',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      name: 'Carlos Mendes',
      phone: '(51) 94321-0987',
      captured_at: new Date('2024-01-25'),
      niche: 'Comércio Local',
      city: 'Porto Alegre',
      state: 'RS',
      status: 'lost',
      created_at: new Date(),
      updated_at: new Date()
    }
  ]);
};
