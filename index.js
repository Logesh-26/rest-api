import express from 'express';
import dotenv from 'dotenv';

import * as db from './services/db.service.js';
import v1Router from './routes/v1.router.js';
import { ApiError } from './util.js';

dotenv.config();
export const app = express();
app.use(express.json());
const port = 3000;


try {
    await db.connect();
} catch (err) {
    console.error('DB error:', err);
    process.exit(1);
}


app.use('/v1', v1Router);

app.use((err, req, res, next) => {
    console.error(err);
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
})

app.listen(port, () => {
    console.log(`server is running on http://localhost:${ port }`);
});
