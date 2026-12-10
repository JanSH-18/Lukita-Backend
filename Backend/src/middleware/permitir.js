import { HttpError } from '../utils/httpError.js'

export function permitir(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.usuarioRol)) {
      return next(new HttpError(403, 'No tienes permisos para realizar esta accion'))
    }

    next()
  }
}
