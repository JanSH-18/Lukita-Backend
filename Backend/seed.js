import 'dotenv/config'

if (!process.env.DATABASE_URL) {
  console.error('Falta DATABASE_URL. Configura .env para apuntar a las tablas de prueba de Neon.')
  process.exitCode = 1
} else {
  const { prisma } = await import('./src/lib/prisma.js')

  async function main() {
    const tx = prisma
    const fechasPrueba = [
        new Date('2026-11-19T09:00:00Z'),
        new Date('2026-11-20T10:00:00Z'),
        new Date('2026-11-21T11:00:00Z'),
        new Date('2026-11-22T12:00:00Z'),
        new Date('2026-11-23T13:00:00Z'),
    ]
    for (const [indice, nombre] of ['Juan', 'María', 'Pedro', 'Ana', 'Luis'].entries()) {
      const existente = await tx.prueba.findFirst({ where: { nombre } })
      const data = { nombre, fecha: fechasPrueba[indice] }
      if (existente) {
        await tx.prueba.update({ where: { id: existente.id }, data })
      } else {
        await tx.prueba.create({ data })
      }
    }

    const categorias = {}
    for (const nombre of ['Bebidas', 'Snacks', 'Limpieza', 'Sin productos aún']) {
      let categoria = await tx.categoriaPrueba.findFirst({ where: { nombre } })
      if (!categoria) categoria = await tx.categoriaPrueba.create({ data: { nombre } })
      categorias[nombre] = categoria
    }

    const productos = [
      { nombre: 'Agua mineral', precio: 2.5, stock: 20, categoria: 'Bebidas' },
      { nombre: 'Jugo de naranja', precio: 4, stock: 15, categoria: 'Bebidas' },
      { nombre: 'Gaseosa', precio: 3.5, stock: 18, categoria: 'Bebidas' },
      { nombre: 'Papas fritas', precio: 3, stock: 12, categoria: 'Snacks' },
      { nombre: 'Galletas', precio: 2, stock: 10, categoria: 'Snacks' },
      { nombre: 'Detergente', precio: 12.9, stock: 8, categoria: 'Limpieza' },
      { nombre: 'Jabón líquido', precio: 8.5, stock: 9, categoria: 'Limpieza' },
    ]
    for (const [indice, producto] of productos.entries()) {
      const categoriaId = categorias[producto.categoria].id
      const data = {
        nombre: producto.nombre,
        precio: producto.precio,
        stock: producto.stock,
        fecha: new Date(Date.UTC(2026, 11, 3 + indice, 12)),
        categoriaId,
      }
      const existente = await tx.producto.findFirst({
        where: { nombre: producto.nombre, categoriaId },
      })
      if (existente) {
        await tx.producto.update({ where: { id: existente.id }, data })
      } else {
        await tx.producto.create({ data })
      }
    }

    const clientes = [
      { nombre: 'Juan Pérez', correo: 'juan@correo.com' },
      { nombre: 'María López', correo: 'maria@correo.com' },
      { nombre: 'Pedro Gómez', correo: 'pedro@correo.com' },
      { nombre: 'Ana Torres', correo: 'ana@correo.com' },
    ]
    const clientesCreados = {}
    for (const cliente of clientes) {
      const existente = await tx.cliente.findFirst({ where: { correo: cliente.correo } })
      clientesCreados[cliente.correo] = existente
        ? await tx.cliente.update({ where: { id: existente.id }, data: cliente })
        : await tx.cliente.create({ data: cliente })
    }

    const pedidos = [
      { correo: 'juan@correo.com', total: 25.5, fecha: new Date('2026-11-15T10:00:00Z') },
      { correo: 'juan@correo.com', total: 12, fecha: new Date('2026-11-17T15:30:00Z') },
      { correo: 'maria@correo.com', total: 48.9, fecha: new Date('2026-11-18T09:15:00Z') },
      { correo: 'pedro@correo.com', total: 7.5, fecha: new Date('2026-11-16T12:00:00Z') },
      { correo: 'pedro@correo.com', total: 33, fecha: new Date('2026-11-19T08:45:00Z') },
      { correo: 'pedro@correo.com', total: 19.9, fecha: new Date('2026-11-19T18:20:00Z') },
    ]
    for (const pedido of pedidos) {
      const clienteId = clientesCreados[pedido.correo].id
      const existente = await tx.pedido.findFirst({
        where: { clienteId, total: pedido.total, fecha: pedido.fecha },
      })
      const data = { clienteId, total: pedido.total, fecha: pedido.fecha }
      if (existente) {
        await tx.pedido.update({ where: { id: existente.id }, data })
      } else {
        await tx.pedido.create({ data })
      }
    }

    console.log('Seed repetible aplicado a Categoria, Producto, Cliente, Pedido y Prueba; no se borraron registros.')
  }

  try {
    await main()
  } catch (error) {
    console.error('No se pudo aplicar el seed de demostracion:', error)
    process.exitCode = 1
  } finally {
    await prisma.$disconnect()
  }
}
