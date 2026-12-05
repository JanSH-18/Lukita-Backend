import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validar } from '../middleware/validar.js'
import { requireAuth } from '../middleware/auth.js'
import {
  actualizarParcialProductoSchema,
  actualizarProductoSchema,
  crearProductoSchema,
  listarProductosQuerySchema,
} from '../schemas/producto.schema.js'
import * as productosController from '../controllers/productos.controller.js'

export const productosRouter = Router()

productosRouter.get(
  '/',
  validar(listarProductosQuerySchema, 'query'),
  asyncHandler(productosController.listar),
)
productosRouter.get('/:id', asyncHandler(productosController.obtener))
productosRouter.post('/', requireAuth, validar(crearProductoSchema), asyncHandler(productosController.crear))
productosRouter.put('/:id', requireAuth, validar(actualizarProductoSchema), asyncHandler(productosController.actualizar))
productosRouter.patch('/:id', requireAuth, validar(actualizarParcialProductoSchema), asyncHandler(productosController.actualizarParcial))
productosRouter.delete('/:id', requireAuth, asyncHandler(productosController.eliminar))
