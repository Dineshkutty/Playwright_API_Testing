const { test, expect } = require('../../fixtures/auth.fixture');
const { UserService } = require('../../services/user.service');
const logger = require('../../utils/logger');

test.describe('User API Tests', () => {
  test('Get users list', async ({ request }) => {
    const api = new UserService(request);
    const res = await api.getUsers();
    logger.info(`Response status: ${res.status()}`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.data)).toBe(true);
  });

  test('Create user', async ({ request }) => {
    const api = new UserService(request);
    const res = await api.createUser({ name: 'Dinesh', job: 'QA' });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.name).toBe('Dinesh');
    logger.info(`User created with name: ${body.name}`);
  });
});
