const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  baseURL: process.env.BASE_URL || 'https://reqres.in',
  testUserEmail: process.env.TEST_USER_EMAIL || 'eve.holt@reqres.in',
  testUserPassword: process.env.TEST_USER_PASSWORD || 'cityslicka'
};
