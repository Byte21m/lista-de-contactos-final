import db from '../../db/index.js';
// eslint-disable-next-line no-unused-vars
import * as z from 'zod';
// eslint-disable-next-line no-unused-vars
import { UserSchema } from './user.schemas.js';

/** @typedef { z.infer<typeof UserSchema> User } */

/**
 * Crea un usuario en la base de datos
 * @param {Object} payload
 * @param {User['email']} payload.email - El correo del usuario
 * @param {User['password_hash']} payload.passwordHash - La contraseña encriptada
 * @returns {Promise<User>}
 */
const createUser = async ({ email, passwordHash }) => {
  const smtm = db.prepare(`
    INSERT INTO users (email, password_hash)
    VALUES (?, ?) RETURNING *
  `);

  const createdUser = smtm.get(email, passwordHash);
  return createdUser;
};

/**
 * Crea un usuario en la base de datos
 * @param {User['id']} id - El id del usuario a eliminar
 * @returns {void}
 */
const deleteUserById = (id) => {
  const smtm = db.prepare('DELETE FROM users WHERE id = ?');
  smtm.run(id);
};

/**
 * Crea un usuario en la base de datos
 * @param {User['email']} email - El correo del usuario
 * @returns {User}
 */
const findUserByEmail = (email) => {
  const smtm = db.prepare('SELECT * FROM users WHERE email = ?');
  const user = smtm.get(email);
  return user;
};

/**
 * Obtener todos los usuarios
 * @returns {User[]}
 */
const findUsers = () => {
  const smtm = db.prepare('SELECT * FROM users');
  const users = smtm.all();
  return users;
};

const userRepository = {
  createUser,
  deleteUserById,
  findUserByEmail,
  findUsers,
};

export default userRepository;
