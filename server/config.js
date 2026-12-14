import 'dotenv/config';

export const CONFIG = {
  PORT: process.env.PORT || 3001,
  JWT_SECRET: process.env.JWT_SECRET || 'lockin-dev-secret-2026',
  DB_FILE: process.env.DB_FILE || 'lockin.db',
  OLLAMA_URL: process.env.OLLAMA_URL || 'http://localhost:11434',
  OLLAMA_MODEL: process.env.OLLAMA_MODEL || 'llama3',
  API_VERSION: 'v1',
};

export default CONFIG;
