import * as z from 'zod';

export const createUserRouteSchema = {
  body: z.object({
    email: z.email({ error: 'Tiene que ser un email valido' }),
    password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,}$/, {
      error: 'Recuerda cumplir los requerimientos de la contraseña',
    }),
  }),
  params: null,
  query: null,
};
