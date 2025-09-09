class AuthController {
  constructor(registerUserUseCase, loginUserUseCase) {
    this.registerUserUseCase = registerUserUseCase;
    this.loginUserUseCase = loginUserUseCase;
  }

  async register(req, res, next) {
    try {
      const { username, email, password } = req.body;
      
      // Validación básica de campos
      if (!username || !email || !password) {
        return res.status(400).json({ 
          success: false, 
          error: 'Username, email and password are required' 
        });
      }

      const user = await this.registerUserUseCase.execute({
        username,
        email,
        password
      });
      
      res.status(201).json({ 
        success: true, 
        message: 'User registered successfully',
        user: {
          id: user.id,
          username: user.username,
          email: user.email
          // No devolver la contraseña por seguridad
        }
      });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { username, password } = req.body;
      
      // Validación básica de campos
      if (!username || !password) {
        return res.status(400).json({ 
          success: false, 
          error: 'Username and password are required' 
        });
      }

      const user = await this.loginUserUseCase.execute({
        username,
        password
      });
      
      res.json({ 
        success: true, 
        message: 'Login successful',
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (err) {
      next(err);
    }
  }
}

export default AuthController;