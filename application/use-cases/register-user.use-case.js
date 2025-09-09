// register-user.use-case.js DEBE contener esto:
class RegisterUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userData) {
    const { username, email, password } = userData;
    
    const existingUsername = await this.userRepository.findByUsername(username);
    if (existingUsername) {
      throw new Error("Username already in use");
    }

    const existingEmail = await this.userRepository.findByEmail(email);
    if (existingEmail) {
      throw new Error("Email already in use");
    }

    const user = await this.userRepository.create({
      username,
      email,
      password
    });

    return user;
  }
}

export default RegisterUserUseCase;