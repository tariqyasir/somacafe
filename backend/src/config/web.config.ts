import * as dotenv from 'dotenv';

// Loaded here as well as in main.ts because gateway decorators read the
// environment as soon as their modules are imported.
dotenv.config();

// Base URL of the web client: CORS origin and target of emailed links.
export const webUrl = (process.env.WEB_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
);

export const allowedOrigins = Array.from(
  new Set([webUrl, 'http://localhost:3000']),
);
