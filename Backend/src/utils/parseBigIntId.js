import { z } from 'zod'
import { HttpError } from './httpError.js'

const MAX_BIGINT_ID = 9223372036854775807n
const idSchema = z
  .string()
  .regex(/^[1-9]\d{0,18}$/)
  .transform((value) => BigInt(value))
  .refine((value) => value <= MAX_BIGINT_ID)

export function parseBigIntId(value) {
  const resultado = idSchema.safeParse(value)
  if (!resultado.success) throw new HttpError(400, 'ID invalido')
  return resultado.data
}
