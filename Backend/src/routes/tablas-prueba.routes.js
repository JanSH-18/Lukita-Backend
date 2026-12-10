import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validar } from '../middleware/validar.js'
import { requireAuth } from '../middleware/auth.js'
import { permitir } from '../middleware/permitir.js'
import {
  actualizarClientePruebaSchema,
  actualizarParcialClientePruebaSchema,
  actualizarParcialPedidoPruebaSchema,
  actualizarParcialPruebaSchema,
  actualizarPedidoPruebaSchema,
  actualizarPruebaSchema,
  crearClientePruebaSchema,
  crearPedidoPruebaSchema,
  crearPruebaSchema,
  idPruebaParamSchema,
} from '../schemas/tablas-prueba.schema.js'
import * as tablasPruebaController from '../controllers/tablas-prueba.controller.js'

export const tablasPruebaRouter = Router()

tablasPruebaRouter.use('/clientes', requireAuth)
tablasPruebaRouter.use('/pedidos', requireAuth)
tablasPruebaRouter.use('/pruebas', requireAuth)

tablasPruebaRouter.get('/clientes', asyncHandler(tablasPruebaController.listarClientes))
tablasPruebaRouter.get(
  '/clientes/:id',
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.obtenerCliente),
)
tablasPruebaRouter.post(
  '/clientes',
  validar(crearClientePruebaSchema),
  asyncHandler(tablasPruebaController.crearCliente),
)
tablasPruebaRouter.put(
  '/clientes/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarClientePruebaSchema),
  asyncHandler(tablasPruebaController.actualizarCliente),
)
tablasPruebaRouter.patch(
  '/clientes/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarParcialClientePruebaSchema),
  asyncHandler(tablasPruebaController.actualizarParcialCliente),
)
tablasPruebaRouter.delete(
  '/clientes/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.eliminarCliente),
)

tablasPruebaRouter.get('/pedidos', asyncHandler(tablasPruebaController.listarPedidos))
tablasPruebaRouter.get(
  '/pedidos/:id',
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.obtenerPedido),
)
tablasPruebaRouter.post(
  '/pedidos',
  validar(crearPedidoPruebaSchema),
  asyncHandler(tablasPruebaController.crearPedido),
)
tablasPruebaRouter.put(
  '/pedidos/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarPedidoPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarPedido),
)
tablasPruebaRouter.patch(
  '/pedidos/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarParcialPedidoPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarParcialPedido),
)
tablasPruebaRouter.delete(
  '/pedidos/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.eliminarPedido),
)

tablasPruebaRouter.get('/pruebas', asyncHandler(tablasPruebaController.listarPruebas))
tablasPruebaRouter.get(
  '/pruebas/:id',
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.obtenerPrueba),
)
tablasPruebaRouter.post(
  '/pruebas',
  validar(crearPruebaSchema),
  asyncHandler(tablasPruebaController.crearPrueba),
)
tablasPruebaRouter.put(
  '/pruebas/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarPrueba),
)
tablasPruebaRouter.patch(
  '/pruebas/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarParcialPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarParcialPrueba),
)
tablasPruebaRouter.delete(
  '/pruebas/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.eliminarPrueba),
)
