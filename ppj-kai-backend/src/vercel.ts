import './config/vercelEnv';
import { createApp } from './app';

/**
 * Entry point for Vercel, which calls the exported app per request instead of running index.ts.
 * The long-running server (npm start) is unchanged. What index.ts does at boot happens elsewhere:
 * default categories are seeded by `npm run build:vercel`, and missed tasks by sweepMissedTasks.
 */
export default createApp();
