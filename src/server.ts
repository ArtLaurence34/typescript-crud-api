import express from 'express';
import cors from 'cors';
import { errorHandler } from './_middleware/errorHandler';
import { initialize } from './_helpers/db';
import usersController from './users/users.controller';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/users', usersController);
app.use(errorHandler);

initialize().then(() => {
  app.listen(4000, () => console.log('Server running on http://localhost:4000'));
}).catch((err) => {
  console.error('DB init failed:', err);
  process.exit(1);
});

setInterval(() => {}, 60000);
