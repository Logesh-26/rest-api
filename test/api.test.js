import request from 'supertest';
import { app } from '../index.js';

describe('get All contacts', () => {
    it('should return a list of contacts', () => {
        request(app)
            .get('/v1/contacts')
            .expect(200);
    })

    it('return 404 for invalid route', () => {
        request(app)
            .get('/v1/contaa')
            .expect(404);
    })
})