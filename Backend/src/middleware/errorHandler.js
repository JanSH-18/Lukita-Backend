import { HttpError } from '../utils/httpError.js'

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message })
  }

  if (err?.name === 'ZodError') {
    return res.status(400).json({ error: 'Datos invalidos', detalles: err.issues })
  }

  if (err?.code === 'P2025') {
    return res.status(404).json({ error: 'Registro no encontrado' })
  }
  if (err?.code === 'P2002') {
    return res.status(409).json({ error: 'El registro ya existe' })
  }
  if (err?.code === 'P2003') {
    if (req.method === 'DELETE') {
      return res.status(409).json({ error: 'No se puede eliminar: hay registros relacionados' })
    }
    return res.status(400).json({ error: 'La relacion indicada no existe' })
  }

  console.error(err)
  return res.status(500).json({ error: 'Error interno del servidor' })
}
