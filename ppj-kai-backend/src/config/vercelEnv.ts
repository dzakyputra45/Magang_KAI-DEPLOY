/** Values Vercel already knows, so they need no manual setup. Explicit settings always win. */
export function applyVercelDefaults(env: NodeJS.ProcessEnv): void {
  // Vercel overwrites X-Forwarded-For with the client's address: exactly one trusted hop.
  env.TRUST_PROXY_HOPS ||= '1';
  if (!env.FRONTEND_URL) {
    const hosts = [env.VERCEL_PROJECT_PRODUCTION_URL, env.VERCEL_BRANCH_URL, env.VERCEL_URL].filter(Boolean);
    if (hosts.length) env.FRONTEND_URL = [...new Set(hosts)].map(host => `https://${host}`).join(',');
  }
}

applyVercelDefaults(process.env);
