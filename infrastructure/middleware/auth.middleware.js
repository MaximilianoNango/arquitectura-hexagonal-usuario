function createAuthMiddleware(authService, userRepository) {
  return async (req, res, next) => {
    try {
      // Verificar si existe el header de autorización
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ success: false, message: 'No token provided' });
      }

      // Extraer el token (eliminar 'Bearer ' si está presente)
      const token = authHeader.replace('Bearer ', '');
      
      // Verificar el token
      const decoded = authService.verifyToken(token);
      if (!decoded) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
      }

      // Buscar el usuario por ID (asumiendo que el token contiene el ID del usuario)
      const user = await userRepository.findById(decoded.id); // Cambié de decoded.user a decoded.id
      
      if (!user) {
        return res.status(401).json({ success: false, message: 'User not found' });
      }
      
      // Agregar usuario a la request
      req.user = user;
      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
  };
}

export default createAuthMiddleware;