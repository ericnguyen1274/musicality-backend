exports.up = function(knex) {
  return knex.schema.createTable('uploaded_files', function(table) {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.string('filename').notNullable();
    table.string('original_name').notNullable();
    table.bigInteger('size').notNullable();
    table.string('type').notNullable();
    table.string('path').notNullable();
    table.timestamp('uploaded_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('uploaded_files');
};
