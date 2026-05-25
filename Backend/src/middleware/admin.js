const adminMiddleware = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Acceso denegado: se requieren permisos de administrador' })
  }
  next()
}

export default adminMiddleware
