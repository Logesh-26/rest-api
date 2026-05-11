import { Router } from 'express'

import * as contactsController from '../../controllers/v1/contacts.controller.js';
import { verify as authMiddleware} from '../../middleware/auth.js';
const router = Router();

router.get('/', contactsController.getAllContacts);
router.post('/', authMiddleware, contactsController.createContact);

router.get('/:contactId', contactsController.getSingleContact);
router.put('/:contactId', authMiddleware, contactsController.updateContact);
router.delete('/:contactId', authMiddleware, contactsController.deleteContact);

export default router;
