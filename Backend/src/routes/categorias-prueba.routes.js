import { Router } from 'express'
import { validar } from '../middleware/validar.js'
import {
  actualizarCategoriaPruebaSchema,
  actualizarParcialCategoriaPruebaSchema,
  crearCategoriaPruebaSchema,
  idPruebaParamSchema,
} from '../schemas/tablas-prueba.schema.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import * as tablasPruebaController from '../controllers/tablas-prueba.controller.js'

export const categoriasPruebaRouter = Router()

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
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarCategoriaPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarCategoria),
)
categoriasPruebaRouter.patch(
  '/:id',
  validar(idPruebaParamSchema, 'params'),
  validar(actualizarParcialCategoriaPruebaSchema),
  asyncHandler(tablasPruebaController.actualizarParcialCategoria),
)
categoriasPruebaRouter.delete(
  '/:id',
  validar(idPruebaParamSchema, 'params'),
  asyncHandler(tablasPruebaController.eliminarCategoria),
)
