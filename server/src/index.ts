import dotenv from 'dotenv';
import { app } from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB().finally(() => {
  app.listen(PORT, () => {
    console.log(`🚀 [Server] Aura API running on http://localhost:${PORT}`);
    console.log(`📦 DB Connected: ${process.env.DB_CONNECTED === 'true' ? 'yes' : 'no'} (mock fallback enabled when no)`);
  });
});

