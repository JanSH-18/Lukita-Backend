import { prisma } from '../lib/prisma.js'
import { HttpError } from '../utils/httpError.js'

const incluirConteoProductos = { _count: { select: { productos: true } } }

async function validarCliente(clienteId) {
  const cliente = await prisma.cliente.findUnique({ where: { id: clienteId } })
  if (!cliente) throw new HttpError(400, 'El cliente indicado no existe')
}

export async function listarCategorias(req, res) {
  const categorias = await prisma.categoriaPrueba.findMany({
    orderBy: { nombre: 'asc' },
    include: incluirConteoProductos,
  })
  res.json(categorias)
}

export async function obtenerCategoria(req, res) {
  const categoria = await prisma.categoriaPrueba.findUnique({
    where: { id: req.params.id },
    include: incluirConteoProductos,
  })
  if (!categoria) throw new HttpError(404, 'Categoria no encontrada')
  res.json(categoria)
}

export async function crearCategoria(req, res) {
  const categoria = await prisma.categoriaPrueba.create({ data: req.body })
  res.status(201).json(categoria)
}

export async function actualizarCategoria(req, res) {
  const categoria = await prisma.categoriaPrueba.update({
    where: { id: req.params.id },
    data: req.body,
    include: incluirConteoProductos,
  })
  res.json(categoria)
}

export async function actualizarParcialCategoria(req, res) {
  const categoria = await prisma.categoriaPrueba.update({
    where: { id: req.params.id },
    data: req.body,
    include: incluirConteoProductos,
  })
  res.json(categoria)
}

export async function eliminarCategoria(req, res) {
  await prisma.categoriaPrueba.delete({ where: { id: req.params.id } })
  res.status(204).end()
}

export async function listarClientes(req, res) {
  const clientes = await prisma.cliente.findMany({ orderBy: { id: 'asc' } })
  res.json(clientes)
}

export async function obtenerCliente(req, res) {
  const cliente = await prisma.cliente.findUnique({ where: { id: req.params.id } })
  if (!cliente) throw new HttpError(404, 'Cliente no encontrado')
  res.json(cliente)
}

export async function crearCliente(req, res) {
  const cliente = await prisma.cliente.create({ data: req.body })
  res.status(201).json(cliente)
}

export async function actualizarCliente(req, res) {
  const cliente = await prisma.cliente.update({
    where: { id: req.params.id },
    data: req.body,
  })
  res.json(cliente)
}

export async function actualizarParcialCliente(req, res) {
  const cliente = await prisma.cliente.update({
    where: { id: req.params.id },
    data: req.body,
  })
  res.json(cliente)
}

export async function eliminarCliente(req, res) {
  await prisma.cliente.delete({ where: { id: req.params.id } })
  res.status(204).end()
}

export async function listarPedidos(req, res) {
  const pedidos = await prisma.pedido.findMany({
    orderBy: { id: 'asc' },
    include: { cliente: true },
  })
  res.json(pedidos)
}

export async function obtenerPedido(req, res) {
  const pedido = await prisma.pedido.findUnique({
    where: { id: req.params.id },
    include: { cliente: true },
  })
  if (!pedido) throw new HttpError(404, 'Pedido no encontrado')
  res.json(pedido)
}

export async function crearPedido(req, res) {
  await validarCliente(req.body.clienteId)
  const pedido = await prisma.pedido.create({
    data: req.body,
    include: { cliente: true },
  })
  res.status(201).json(pedido)
}

export async function actualizarPedido(req, res) {
  await validarCliente(req.body.clienteId)
  const pedido = await prisma.pedido.update({
    where: { id: req.params.id },
    data: req.body,
    include: { cliente: true },
  })
  res.json(pedido)
}

export async function actualizarParcialPedido(req, res) {
  if (req.body.clienteId !== undefined) await validarCliente(req.body.clienteId)
  const pedido = await prisma.pedido.update({
    where: { id: req.params.id },
    data: req.body,
    include: { cliente: true },
  })
  res.json(pedido)
}

export async function eliminarPedido(req, res) {
  await prisma.pedido.delete({ where: { id: req.params.id } })
  res.status(204).end()
}

export async function listarPruebas(req, res) {
  const pruebas = await prisma.prueba.findMany({ orderBy: { id: 'asc' } })
  res.json(pruebas)
}

export async function obtenerPrueba(req, res) {
  const prueba = await prisma.prueba.findUnique({ where: { id: req.params.id } })
  if (!prueba) throw new HttpError(404, 'Registro de prueba no encontrado')
  res.json(prueba)
}

export async function crearPrueba(req, res) {
  const prueba = await prisma.prueba.create({ data: req.body })
  res.status(201).json(prueba)
}

export async function actualizarPrueba(req, res) {
  const prueba = await prisma.prueba.update({
    where: { id: req.params.id },
    data: req.body,
  })
  res.json(prueba)
}

export async function actualizarParcialPrueba(req, res) {
  const prueba = await prisma.prueba.update({
    where: { id: req.params.id },
    data: req.body,
  })
  res.json(prueba)
}

export async function eliminarPrueba(req, res) {
  await prisma.prueba.delete({ where: { id: req.params.id } })
  res.status(204).end()
}
