import { Router } from 'express';
import { logInSchema } from './auth.routes.schemas.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../user/user.repository.js';
import authRepository from './auth.repository.js';
const authRouter = Router();

authRouter.post('/', async (req, res) => {
  // 1. Validamos la data recibida
  const body = logInSchema.parse(req.body);

  // 2. Buscar el posible usuario en la base de datos
  const user = userRepository.findUserByEmail(body.email);

  if (!user) {
    return res.status(403).json({ error: 'Usuario o contraseña invalida' });
  }

  // 3. Comprobar la contraseña
  const isPasswordCorrect = await bcrypt.compare(body.password, user.password_hash);

  if (!isPasswordCorrect) {
    return res.status(403).json({ error: 'Usuario o contraseña invalida' });
  }

  // 4. Crear token para cookies
  const accessToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: '30m',
    },
  );

  const refreshTokenId = crypto.randomUUID();

  const refreshToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: '7d',
      jwtid: refreshTokenId,
    },
  );

  authRepository.createSession({ jwtid: refreshTokenId, userId: user.id });

  const expireDate = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

  res.cookie('refresh_token', refreshToken, {
    expires: expireDate,
    httpOnly: true,
    secure: process.env.ENV_MODE === 'prod',
    sameSite: 'strict',
    path: '/api/refresh',
  });

  return res.status(201).json({ accessToken, userId: user.id, email: user.email });
});

export default authRouter;
