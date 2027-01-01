import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyVercelDefaults } from './vercelEnv';

test('Vercel defaults trust one proxy hop and allow the deployment origins', () => {
  const env: NodeJS.ProcessEnv = { NODE_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'a.vercel.app', VERCEL_URL: 'a-1.vercel.app' };
  applyVercelDefaults(env);
  assert.equal(env.TRUST_PROXY_HOPS, '1');
  assert.equal(env.FRONTEND_URL, 'https://a.vercel.app,https://a-1.vercel.app');
});

test('explicit settings are kept', () => {
  const env: NodeJS.ProcessEnv = { NODE_ENV: 'production', TRUST_PROXY_HOPS: '2', FRONTEND_URL: 'https://x.id', VERCEL_URL: 'a.vercel.app' };
  applyVercelDefaults(env);
  assert.equal(env.TRUST_PROXY_HOPS, '2');
  assert.equal(env.FRONTEND_URL, 'https://x.id');
});
