import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  databaseUrl: string | undefined;
};

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL,
};

if (config.databaseUrl === undefined) {
  console.error('Error: DATABASE_URL env variable is not defined.');
  process.exit(1);
};

export const pool = new Pool({
  connectionString: config.databaseUrl,
});

export default config;