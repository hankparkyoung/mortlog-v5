import express from 'express';
import cors from 'cors';
import gameRoutes from './routes/gameRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

const corsOptions = {
  origin: 'http://localhost:5173'
};
app.use(cors(corsOptions));

app.use(express.json());

app.use('/games', gameRoutes);

app.use(errorHandler);

export default app;