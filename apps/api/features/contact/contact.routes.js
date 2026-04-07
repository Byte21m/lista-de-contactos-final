import { Router } from 'express';
import {
  createContactRouteSchema,
  deleteContactRouteSchema,
  updateContactRouteSchema,
} from './contact.routes.schemas.js';
import contactRepository from './contact.repository.js';
const contactRouter = Router();

contactRouter.post('/', async (req, res) => {
  // 1. Validar el requerimiento
  const body = createContactRouteSchema.body.parse(req.body);
  // 2. Guardarlo en db
  const createdContact = contactRepository.createContact({
    name: body.name,
    phone: body.phone,
    userId: req.user.id,
  });
  // 3. Responder con el contacto guardado
  return res.status(201).json(createdContact);
});

contactRouter.get('/', async (req, res) => {
  // 1. Obtener los contactos en db
  const contacts = contactRepository.getContacts(req.user.id);
  // 3. Responder con los contactos
  return res.status(200).json(contacts);
});

contactRouter.put('/:id', async (req, res) => {
  // 1. Validar el requerimiento
  const body = updateContactRouteSchema.body.parse(req.body);
  const params = updateContactRouteSchema.params.parse(req.params);
  // 2. Guardarlo en db
  const updatedContact = contactRepository.updateContact({
    id: params.id,
    name: body.name,
    phone: body.phone,
    userId: req.user.id,
  });
  // 3. Responder con el contacto guardado
  return res.status(200).json(updatedContact);
});

contactRouter.delete('/:id', async (req, res) => {
  // 1. Validar el requerimiento
  const params = deleteContactRouteSchema.params.parse(req.params);
  // 2. Borrarlo en db
  const deletedContact = contactRepository.deleteContact({
    id: params.id,
    userId: req.user.id,
  });
  // 3. Responder con el contacto eliminado
  return res.status(200).json(deletedContact);
});

export default contactRouter;
