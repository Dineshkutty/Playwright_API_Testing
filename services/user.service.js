const logger = require('../utils/logger');

class UserService {
  constructor(request) {
    this.request = request;
  }

  async getUsers() {
    logger.info("Fetching users list...");
    return await this.request.get('/api/users?page=1');
  }

  async getUser(id) {
    logger.info(`Fetching user with ID: ${id}`);
    return await this.request.get(`/api/users/${id}`);
  }

  async createUser(data) {
    logger.info(`Creating user: ${data.name}`);
    return await this.request.post('/api/users', { data });
  }

  async updateUser(id, data) {
    logger.info(`Updating user ID: ${id}`);
    return await this.request.put(`/api/users/${id}`, { data });
  }

  async deleteUser(id) {
    logger.info(`Deleting user ID: ${id}`);
    return await this.request.delete(`/api/users/${id}`);
  }
}

module.exports = { UserService };
