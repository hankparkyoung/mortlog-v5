import { Pool } from 'pg';
import config from '../config.js';

const pool = new Pool({
  connectionString: config.databaseUrl,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('Error connecting to the database:', err.stack);
    process.exit(1);
  } else {
    console.log('Successfully connected to the PostgreSQL database!');
    release();
  }
});

export { pool };