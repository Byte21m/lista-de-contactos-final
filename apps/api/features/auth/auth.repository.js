import db from '../../db/index.js';
// eslint-disable-next-line no-unused-vars
import * as z from 'zod';
// eslint-disable-next-line no-unused-vars
import { sessionSchema } from './auth.schemas.js';

/** @typedef { z.infer<typeof sessionSchema> Session } */

/**
 * Crea una sesion
 * @param {Object} payload
 * @param {Session['jwtid']} payload.jwtid - El id del token
 * @param {Session['user_id']} payload.userId - El id del usuario
 * @returns {Session}
 */
const createSession = ({ jwtid, userId }) => {
  const smtm = db.prepare('INSERT INTO sessions (jwtid, user_id) VALUES (?,?) RETURNING *');

  const createdSession = smtm.get(jwtid, userId);
  return createdSession;
};

const authRepository = { createSession };
export default authRepository;
