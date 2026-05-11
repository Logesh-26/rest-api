import { Router } from 'express';
import jwt from 'jsonwebtoken';

import contactsRouter from './v1/contacts.router.js';
const router = Router();

router.post('/get-token', (req, res, next) => {
    const { username, password } = req.body;
    if (username !== 'contactapp' || password !== 'ContactApp@1') {
        return next(ApiError(401, 'Auth Failed'));
    }
    res.status(200).json({
        token: jwt.sign({
            role: 'admin'
        }, 'supersecret')
    })
})
router.use('/contacts', contactsRouter)

export default router;
