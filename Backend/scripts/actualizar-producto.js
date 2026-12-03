import 'dotenv/config'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

if (!process.env.DATABASE_URL) {
  console.error('Falta DATABASE_URL. Configura .env para apuntar a la base Neon de pruebas.')
  process.exitCode = 1
} else {
  const { prisma } = await import('../src/lib/prisma.js')

  try {
    const sql = await readFile(fileURLToPath(new URL('../prisma/actualizar-producto.sql', import.meta.url)), 'utf8')
    const instrucciones = sql.split(';').map((instruccion) => instruccion.trim()).filter(Boolean)

    await prisma.$transaction(async (tx) => {
      for (const instruccion of instrucciones) {
        await tx.$executeRawUnsafe(instruccion)
      }
    })

    console.log('public."Producto" ahora incluye stock y fecha; sus registros existentes se conservaron.')
  } catch (error) {
    console.error('No se pudo actualizar public."Producto":', error)
    process.exitCode = 1
  } finally {
    await prisma.$disconnect()
  }
}
