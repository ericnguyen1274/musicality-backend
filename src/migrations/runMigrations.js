const knex = require('knex');
const knexConfig = require('../../knexfile');

const db = knex(knexConfig.development);

const createTables = async () => {
  try {
    // Drop existing tables in reverse dependency order
    await db.schema.dropTableIfExists('tracks');
    await db.schema.dropTableIfExists('projects');
    await db.schema.dropTableIfExists('users');

    // Create users table
    await db.schema.createTable('users', function(table) {
      table.increments('id').primary();
      table.string('name', 255).notNullable();
      table.string('email', 255).unique().notNullable();
      table.string('phone', 20).unique();
      table.string('password', 255).notNullable();
      table.boolean('isVerified').defaultTo(false);
      table.string('verificationToken', 255);
      table.timestamp('verificationTokenExpires');
      table.timestamp('createdAt').defaultTo(db.fn.now());
      table.timestamp('updatedAt').defaultTo(db.fn.now());
    });

    // Create projects table
    await db.schema.createTable('projects', function(table) {
      table.increments('id').primary();
      table.string('name', 255).notNullable();
      table.text('description');
      table.integer('user_id').references('id').inTable('users');
      table.timestamp('created_at').defaultTo(db.fn.now());
      table.timestamp('updated_at').defaultTo(db.fn.now());
    });

    // Create tracks table using Knex migration
    await db.schema.createTable('tracks', (table) => {
       table.increments('id').primary();
       table.string('name', 255).notNullable();
       table.integer('project_id').references('id').inTable('projects');
       table.integer('user_id').references('id').inTable('users');
       table.text('data'); // serialized notes
       table.timestamp('created_at').defaultTo(db.fn.now());
       table.timestamp('updated_at').defaultTo(db.fn.now());
      });
  
  // create files 

  await db.schema.createTable('uploaded_files', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.string('filename').notNullable();
    table.string('original_name').notNullable();
    table.bigInteger('size').notNullable();
    table.string('type').notNullable();
    table.string('path').notNullable();
    table.timestamp('uploaded_at').defaultTo(db.fn.now());
  });

  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

createTables();
