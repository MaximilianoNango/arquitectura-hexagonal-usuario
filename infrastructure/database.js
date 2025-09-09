import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Para obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ruta del archivo JSON para almacenar usuarios
const usersFilePath = path.join(__dirname, '..', 'storage', 'users.json');

class Database {
  constructor() {
    // Crear el directorio storage si no existe
    const storageDir = path.join(__dirname, '..', 'storage');
    if (!fs.existsSync(storageDir)) {
      fs.mkdirSync(storageDir, { recursive: true });
    }
    
    // Crear el archivo users.json si no existe
    if (!fs.existsSync(usersFilePath)) {
      fs.writeFileSync(usersFilePath, JSON.stringify([]));
    }
  }

  // Leer todos los usuarios
  async readUsers() {
    try {
      const data = fs.readFileSync(usersFilePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading users file:', error);
      return [];
    }
  }

  // Escribir usuarios en el archivo
  async writeUsers(users) {
    try {
      fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
      return true;
    } catch (error) {
      console.error('Error writing users file:', error);
      return false;
    }
  }

  // Buscar usuario por username
  async findUserByUsername(username) {
    const users = await this.readUsers();
    return users.find(user => user.username === username);
  }

  // Buscar usuario por email
  async findUserByEmail(email) {
    const users = await this.readUsers();
    return users.find(user => user.email === email);
  }

  // Buscar usuario por ID
  async findUserById(id) {
    const users = await this.readUsers();
    return users.find(user => user.id === id);
  }

  // Agregar nuevo usuario
  async addUser(user) {
    const users = await this.readUsers();
    users.push(user);
    return await this.writeUsers(users);
  }

  // Método execute para compatibilidad (no necesario para JSON)
  async execute(query, params = []) {
    console.warn('Execute method not implemented for JSON database');
    return [];
  }

  // Cerrar "conexión" (no necesario para JSON)
  async close() {
    console.log('JSON database connection closed');
  }
}

export default Database;