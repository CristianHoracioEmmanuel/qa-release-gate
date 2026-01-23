import { test, expect } from '@playwright/test';

const BASE_URL = process.env.API_BASE_URL ?? 'http://127.0.0.1:5248';

test('health endpoint returns ok', async ({ request }) => {
  const res = await request.get(`${BASE_URL}/health`);
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body).toEqual({ status: 'ok' });
});

test('users endpoints work (GET + POST)', async ({ request }) => {
  // GET users
  const listRes = await request.get(`${BASE_URL}/users`);
  expect(listRes.status()).toBe(200);

  const users = await listRes.json();
  expect(Array.isArray(users)).toBe(true);

  // POST new user (use random id to avoid conflict)
  const newId = Math.floor(Math.random() * 100000) + 1000;
  const payload = { id: newId, name: 'Playwright Test User', email: 'pw@test.com' };

  const postRes = await request.post(`${BASE_URL}/users`, { data: payload });
  expect([200, 201]).toContain(postRes.status());

  const created = await postRes.json();
  expect(created).toHaveProperty('id', newId);
});
