class LoginUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(credentials) {
    const { username, password } = credentials;
    
    // Buscar usuario por username (cambié de email a username para coincidir con tu controller)
    const user = await this.userRepository.findByUsername(username);
    if (!user) {
      throw new Error("User not found");
    }

    // Comparar contraseñas directamente (sin authService por ahora)
    // En una implementación real, aquí deberías usar bcrypt o similar
    if (password !== user.password) {
      throw new Error("Invalid password");
    }

    // Devolver usuario sin la contraseña por seguridad
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export default LoginUserUseCase;