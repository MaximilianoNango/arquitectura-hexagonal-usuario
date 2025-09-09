import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';

// Para __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Importaciones corregidas - rutas relativas desde web/index.js
import Database from '../infrastructure/database.js';
import UserRepository from '../adapters/out/user.repository.js';
import RegisterUserUseCase from '../application/use-cases/register-user.use-case.js';
import LoginUserUseCase from '../application/use-cases/login-user.use-case.js';
import AuthController from '../adapters/in/auth.controllers.js';
import createAuthRoutes from '../adapters/in/web/auth.routes.js';

class Application {
  constructor() {
    this.app = express();
    this.database = new Database();
    this.userRepository = new UserRepository(this.database);
  }

  async initialize() {
    // Casos de uso
const registerUserUseCase = new RegisterUserUseCase(this.userRepository);
const loginUserUseCase = new LoginUserUseCase(this.userRepository);

// Controlador
const authController = new AuthController(registerUserUseCase, loginUserUseCase);

    // Middleware básico
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(express.json());
    
    // Servir archivos estáticos - ruta corregida
    this.app.use(express.static(path.join(__dirname, 'public')));

    // Rutas API
    this.app.use('/api/auth', createAuthRoutes(authController));

    // Servir página de login
    this.app.get(['/', '/login'], (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'login.html'));
    });

    // Health check
    this.app.get('/health', (req, res) => {
      res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        message: 'Servidor de autenticación funcionando correctamente'
      });
    });

    // Manejo de errores
    this.app.use((err, req, res, next) => {
      console.error('Error:', err);
      res.status(500).json({ 
        success: false, 
        error: 'Internal Server Error',
        message: err.message 
      });
    });

    // Manejo de rutas no encontradas
   this.app.all('', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Endpoint not found',
    path: req.path
  });
});

    await this.start();
  }

  async start() {
    const port = process.env.PORT || 3000;
    this.server = this.app.listen(port, () => {
      console.log(`✨ Servidor mágico ejecutándose en http://localhost:${port}`);
      console.log(`🌙 Ruta de login: http://localhost:${port}/login`);
      console.log(`🔧 Health check: http://localhost:${port}/health`);
      console.log(`🛣️  API Auth: http://localhost:${port}/api/auth`);
    });
  }

  async stop() {
    if (this.server) {
      this.server.close();
      console.log('Servidor detenido');
    }
  }
}

// Manejo de cierre graceful
process.on('SIGINT', async () => {
  console.log('\n🔻 Recibida señal de interrupción, cerrando servidor...');
  await app.stop();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🔻 Recibida señal de terminación, cerrando servidor...');
  await app.stop();
  process.exit(0);
});

// Iniciar aplicación
const app = new Application();
app.initialize().catch(error => {
  console.error('❌ Error al iniciar la aplicación:', error);
  process.exit(1);
});

export default app;