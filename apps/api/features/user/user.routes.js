import { Router } from 'express';
import { createUserRouteSchema } from './user.routes.schemas.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from './user.repository.js';
import nodemailerService from '../../services/nodemailer.js';
const userRouter = Router();

userRouter.post('/', async (req, res, next) => {
  let createdUser = null;
  try {
    // 1. Validar el requerimiento
    const body = createUserRouteSchema.body.parse(req.body);
    // 2. Encriptar la contraseña
    const passwordHash = await bcrypt.hash(body.password, 10);
    // 3. Guardar en la base datos
    createdUser = await userRepository.createUser({ email: body.email, passwordHash });
    // 4. Enviar el correo de validacion
    const emailToken = jwt.sign({ id: createdUser.id }, process.env.EMAIL_TOKEN_SECRET);

    await nodemailerService.sendMail({
      to: createdUser.email,
      html: `
        <div>
          <h1>Verifica tu correo</h1>
          <a href="http://localhost:3000/verify/${emailToken}">Verificar</a>
        </div>
        `,
    });

    res.status(201).json(createdUser);
  } catch (error) {
    if (createdUser) {
      console.log('Hay un usuario creado');
      userRepository.deleteUserById(createdUser.id);
    }

    next(error);
  }
});

export default userRouter;
