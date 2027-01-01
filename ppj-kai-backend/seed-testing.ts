/** Build step on Vercel: create the test accounts only when SEED_PASSWORD is configured. */
if (process.env.SEED_PASSWORD) require('./seed-user');
else console.log('SEED_PASSWORD kosong: akun uji tidak dibuat.');

export {};
