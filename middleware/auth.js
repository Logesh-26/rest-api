import jwt from 'jsonwebtoken';
import { ApiError } from '../util.js';

export function verify(req, res, next) {
    const { token } = req.headers;
    if (!jwt.verify(token, 'supersecret')) {
        return next(ApiError(401, 'Auth Failed'));
    }
    next();
}