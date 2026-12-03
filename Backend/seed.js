import { prisma } from '../src/lib/prisma.js'

async function main() {
  // Limpiar solo las tablas de práctica (de hijos a padres)
  await prisma.pedido.deleteMany()
  await prisma.producto.deleteMany()
  await prisma.cliente.deleteMany()
  await prisma.categoriaPrueba.deleteMany()
  await prisma.prueba.deleteMany()

  await prisma.prueba.createMany({
    data: [
      { nombre: 'Juan', fecha: new Date('2026-11-19T09:00:00Z') },
      { nombre: 'María', fecha: new Date('2026-11-20T10:00:00Z') },
      { nombre: 'Pedro', fecha: new Date('2026-11-21T11:00:00Z') },
      { nombre: 'Ana', fecha: new Date('2026-11-22T12:00:00Z') },
      { nombre: 'Luis', fecha: new Date('2026-11-23T13:00:00Z') },
    ],
  })

  await prisma.categoriaPrueba.create({
    data: {
      nombre: 'Bebidas',
      productos: {
        create: [
          { nombre: 'Agua mineral', precio: 2.5 },
          { nombre: 'Jugo de naranja', precio: 4.0 },
          { nombre: 'Gaseosa', precio: 3.5 },
        ],
      },
    },
  })
  await prisma.categoriaPrueba.create({
    data: {
      nombre: 'Snacks',
      productos: { create: [{ nombre: 'Papas fritas', precio: 3.0 }, { nombre: 'Galletas', precio: 2.0 }] },
    },
  })
  await prisma.categoriaPrueba.create({
    data: {
      nombre: 'Limpieza',
      productos: { create: [{ nombre: 'Detergente', precio: 12.9 }, { nombre: 'Jabón líquido', precio: 8.5 }] },
    },
  })
  await prisma.categoriaPrueba.create({ data: { nombre: 'Sin productos aún' } })

  await prisma.cliente.create({
    data: {
      nombre: 'Juan Pérez',
      correo: 'juan@correo.com',
      pedidos: {
        create: [
          { total: 25.5, fecha: new Date('2026-11-15T10:00:00Z') },
          { total: 12.0, fecha: new Date('2026-11-17T15:30:00Z') },
        ],
      },
    },
  })
  await prisma.cliente.create({
    data: {
      nombre: 'María López',
      correo: 'maria@correo.com',
      pedidos: { create: [{ total: 48.9, fecha: new Date('2026-11-18T09:15:00Z') }] },
    },
  })
  await prisma.cliente.create({
    data: {
      nombre: 'Pedro Gómez',
      correo: 'pedro@correo.com',
      pedidos: {
        create: [
          { total: 7.5, fecha: new Date('2026-11-16T12:00:00Z') },
          { total: 33.0, fecha: new Date('2026-11-19T08:45:00Z') },
          { total: 19.9, fecha: new Date('2026-11-19T18:20:00Z') },
        ],
      },
    },
  })
  await prisma.cliente.create({ data: { nombre: 'Ana Torres', correo: 'ana@correo.com' } })

  console.log('Datos insertados en Prueba, Categoria, Producto, Cliente y Pedido.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())