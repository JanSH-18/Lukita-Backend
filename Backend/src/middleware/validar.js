export function validar(schema, fuente = 'body') {
  return (req, res, next) => {
    const resultado = schema.safeParse(req[fuente])
    if (!resultado.success) {
      return res.status(400).json({
        error: 'Datos invalidos',
        detalles: resultado.error.issues.map((issue) => ({
          campo: issue.path.join('.'),
          mensaje: issue.message,
        })),
      })
    }

    if (fuente === 'query') {
      req.validatedQuery = resultado.data
    } else {
      req[fuente] = resultado.data
    }
    next()
  }
}
