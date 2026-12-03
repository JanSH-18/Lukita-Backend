import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { HttpError } from '../utils/httpError.js'

const idSchema = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(z.number().int().positive().max(2147483647))

function parsearId(value) {
  const resultado = idSchema.safeParse(value)
  if (!resultado.success) throw new HttpError(400, 'ID invalido')
  return resultado.data
}

async function validarCategoria(categoriaId) {
  if (categoriaId === undefined) return

  const categoria = await prisma.categoriaPrueba.findUnique({ where: { id: categoriaId } })
  if (!categoria) throw new HttpError(400, 'La categoria indicada no existe')
}

export async function listar(req, res) {
  const productos = await prisma.producto.findMany({
    where: req.validatedQuery.categoriaId ? { categoriaId: req.validatedQuery.categoriaId } : undefined,
    orderBy: { id: 'asc' },
    include: { categoria: true },
  })
  res.json(productos)
}

export async function obtener(req, res) {
  const id = parsearId(req.params.id)
  const producto = await prisma.producto.findUnique({
    where: { id },
    include: { categoria: true },
  })
  if (!producto) throw new HttpError(404, 'Producto no encontrado')
  res.json(producto)
}

export async function crear(req, res) {
  await validarCategoria(req.body.categoriaId)
  const producto = await prisma.producto.create({
    data: req.body,
    include: { categoria: true },
  })
  res.status(201).json(producto)
}

export async function actualizar(req, res) {
  const id = parsearId(req.params.id)
  await validarCategoria(req.body.categoriaId)
  const producto = await prisma.producto.update({
    where: { id },
    data: req.body,
    include: { categoria: true },
  })
  res.json(producto)
}

export async function actualizarParcial(req, res) {
  const id = parsearId(req.params.id)
  await validarCategoria(req.body.categoriaId)
  const producto = await prisma.producto.update({
    where: { id },
    data: req.body,
    include: { categoria: true },
  })
  res.json(producto)
}

export async function eliminar(req, res) {
  const id = parsearId(req.params.id)
  await prisma.producto.delete({ where: { id } })
  res.status(204).end()
}
