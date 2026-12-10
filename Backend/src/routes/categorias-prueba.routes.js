import { Router } from 'express'
import { validar } from '../middleware/validar.js'
import { requireAuth } from '../middleware/auth.js'
import { permitir } from '../middleware/permitir.js'
import {
  actualizarCategoriaPruebaSchema,
  actualizarParcialCategoriaPruebaSchema,
  crearCategoriaPruebaSchema,
  idPruebaParamSchema,
} from '../schemas/tablas-prueba.schema.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import * as tablasPruebaController from '../controllers/tablas-prueba.controller.js'

export const categoriasPruebaRouter = Router()

categoriasPruebaRouter.use(requireAuth)

categoriasPruebaRouter.get('/', asyncHandler(tablasPruebaController.listarCategorias))
categoriasPruebaRouter.get(
  '/:id',
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.obtenerCategoria),
)
categoriasPruebaRouter.post(
  '/',
  validar(crearCategoriaPruebaSchema),
  asyncHandler(tablasPruebaController.crearCategoria),
)
categoriasPruebaRouter.put(
  '/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarCategoriaPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarCategoria),
)
categoriasPruebaRouter.patch(
  '/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarParcialCategoriaPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarParcialCategoria),
)
categoriasPruebaRouter.delete(
  '/:id',
  permitir('admin'),
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.eliminarCategoria),
)
