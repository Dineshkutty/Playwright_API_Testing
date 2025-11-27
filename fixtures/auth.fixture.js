const base = require('@playwright/test').test;
const expect = require('@playwright/test').expect;
const { testUserEmail, testUserPassword } = require('../utils/env');
const logger = require('../utils/logger');

const test = base.extend({
  token: async ({ request }, use) => {
    logger.info("Generating auth token...");
    const res = await request.post('/api/login', {
      data: { email: testUserEmail, password: testUserPassword }
    });
    if (res.ok()) {
      const body = await res.json();
      logger.info("Token generated successfully");
      await use(body.token || '');
    } else {
      logger.warn("Token generation failed, using empty token");
      await use('');
    }
  }
});

module.exports = { test, expect };
