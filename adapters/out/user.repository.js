// user.repository.js DEBE contener esto:
class UserRepository {
  constructor(database) {
    this.database = database;
  }

  async findByUsername(username) {
    return await this.database.findUserByUsername(username);
  }

  async findByEmail(email) {
    return await this.database.findUserByEmail(email);
  }

  async findById(id) {
    return await this.database.findUserById(id);
  }

  async create(userData) {
    const id = Date.now().toString();
    const newUser = {
      id,
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    if (await this.database.addUser(newUser)) {
      return newUser;
    }
    return null;
  }
}

export default UserRepository;