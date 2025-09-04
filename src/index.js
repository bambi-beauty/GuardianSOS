import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv/config';
import authRoute from '../routes/authRoute.js';
import { ConnectDB } from '../lib/db.js';

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());

app.use(express.json());
app.use('/api/auth', authRoute);

const startServer = async () => {
  try {
    await ConnectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};
startServer();
