class User {
  constructor(id, username, email, password) {
    this.id = id;
    this.username = username; // Cambié 'name' por 'username'
    this.email = email;
    this.password = password;
    this.createdAt = new Date(); // Generamos la fecha automáticamente
  }

  validate() {
    if (!this.username || !this.email || !this.password) {
      throw new Error("Username, email and password are required");
    }
    
    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      throw new Error("Invalid email format");
    }
    
    // Validación de longitud de password
    if (this.password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }
  }

  // Método para obtener una versión segura del usuario (sin password)
  toSafeObject() {
    const { password, ...safeUser } = this;
    return safeUser;
  }
}

export default User;