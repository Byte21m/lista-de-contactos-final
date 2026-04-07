import db from './index.js';

const createUsersTable = async () => {
  const statement = db.prepare(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT UNIQUE NOT NULL,
      email_verified BOOLEAN DEFAULT false
    )
  `);
  statement.run();
  console.log('Tabla de usuarios creada!');
};

const createContactsTable = async () => {
  const statement = db.prepare(`
    CREATE TABLE contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      user_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);
  statement.run();
  console.log('Tabla de contactos creada!');
};

const createSessionTable = async () => {
  const statement = db.prepare(`
    CREATE TABLE sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      jwtid TEXT UNIQUE NOT NULL,
      user_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);
  statement.run();
  console.log('Tabla de sesion creada!');
};

const resetDb = async () => {
  db.prepare('DROP TABLE IF EXISTS contacts').run();
  db.prepare('DROP TABLE IF EXISTS sessions').run();
  db.prepare('DROP TABLE IF EXISTS users').run();
  console.log('Tablas eliminadas');
};

export const createTables = async () => {
  await resetDb();
  await createUsersTable();
  await createContactsTable();
  await createSessionTable();
  console.log('Tablas creadas');
};

createTables();
