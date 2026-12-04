import { z } from 'zod'

const camposProducto = {
  nombre: z.string().trim().min(3, 'Minimo 3 caracteres').max(120),
  precio: z.number().finite().positive('Debe ser mayor a 0').max(99999999.99),
  stock: z.number().int().min(0, 'No puede ser negativo').max(2147483647),
  fecha: z.coerce.date(),
  categoriaId: z.number().int().positive().max(2147483647),
}

export const crearProductoSchema = z.object({
  ...camposProducto,
  stock: camposProducto.stock.default(0),
})


export const actualizarProductoSchema = z.object(camposProducto)


export const actualizarParcialProductoSchema = z
  .object(camposProducto)
  .partial()
  .refine((datos) => Object.keys(datos).length > 0, 'Debes enviar al menos un campo para actualizar')

export const listarProductosQuerySchema = z.object({
  categoriaId: z
    .string()
    .regex(/^[1-9]\d*$/)
    .transform(Number)
    .pipe(z.number().int().max(2147483647))
    .optional(),
})
