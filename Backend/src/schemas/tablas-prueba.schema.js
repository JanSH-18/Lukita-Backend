import { z } from 'zod'

const idPruebaSchema = z.number().int().positive().max(2147483647)
const fechaSchema = z.coerce.date()
const totalSchema = z.number().finite().positive('El total debe ser mayor a 0')

function parcialNoVacio(schema) {
  return schema.partial().refine(
    (datos) => Object.keys(datos).length > 0,
    'Debes enviar al menos un campo para actualizar',
  )
}

export const idPruebaParamSchema = z.object({
  id: z
    .string()
    .regex(/^[1-9]\d*$/, 'El ID debe ser un entero positivo')
    .transform(Number)
    .pipe(idPruebaSchema),
})

const camposCategoriaPrueba = {
  nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
}

export const crearCategoriaPruebaSchema = z.object(camposCategoriaPrueba)
export const actualizarCategoriaPruebaSchema = z.object(camposCategoriaPrueba)
export const actualizarParcialCategoriaPruebaSchema = parcialNoVacio(
  z.object(camposCategoriaPrueba),
)

const camposClientePrueba = {
  nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
  correo: z.string().trim().email('El correo no es valido'),
}

export const crearClientePruebaSchema = z.object(camposClientePrueba)
export const actualizarClientePruebaSchema = z.object(camposClientePrueba)
export const actualizarParcialClientePruebaSchema = parcialNoVacio(
  z.object(camposClientePrueba),
)

const camposPedidoPrueba = {
  clienteId: idPruebaSchema,
  total: totalSchema,
}

export const crearPedidoPruebaSchema = z.object({
  ...camposPedidoPrueba,
  fecha: fechaSchema.optional(),
})
export const actualizarPedidoPruebaSchema = z.object({
  ...camposPedidoPrueba,
  fecha: fechaSchema,
})
export const actualizarParcialPedidoPruebaSchema = parcialNoVacio(
  z.object({ ...camposPedidoPrueba, fecha: fechaSchema }),
)

export const crearPruebaSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
  fecha: fechaSchema,
})
export const actualizarPruebaSchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
  fecha: fechaSchema,
})
export const actualizarParcialPruebaSchema = parcialNoVacio(
  z.object({
    nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
    fecha: fechaSchema,
  }),
)
