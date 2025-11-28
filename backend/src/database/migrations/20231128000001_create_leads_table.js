/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('leads', (table) => {
    table.increments('id').primary();
    table.string('name', 255).notNullable();
    table.string('phone', 50).notNullable();
    table.date('captured_at').notNullable();
    table.string('niche', 255).notNullable();
    table.string('city', 255).notNullable();
    table.string('state', 2).notNullable();
    table.string('website', 500);
    table.enum('status', ['new', 'contacted', 'qualified', 'converted', 'lost']).defaultTo('new');
    table.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('leads');
};
