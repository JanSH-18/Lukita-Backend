export default {
  openapi: '3.0.0',
  info: {
    title: 'Lukita API',
    version: '1.0.0',
    description: 'API de Lukita (finanzas) y retos de clase. Las rutas /api/perfiles/... requieren Authorization: Bearer <token>.', 
  },
  tags: [
    { name: 'default', description: 'Endpoints generales de la API.' },
    { name: 'Categoria de prueba', description: 'CRUD de public."Categoria".' },
    { name: 'Cliente de prueba', description: 'CRUD de public."Cliente".' },
    { name: 'Pedido de prueba', description: 'CRUD de public."Pedido".' },
    { name: 'Producto de prueba', description: 'CRUD de public."Producto".' },
    { name: 'Registro de prueba', description: 'CRUD de public."Prueba".' },
  ],
  paths: {
    "/": {
      get: {
        tags: ['default'],
        summary: 'Estado general de la API',
        responses: {
          200: { description: 'API disponible' }
        }
      }
    },
    "/api/health": {
      get: {
        tags: ['default'],
        summary: 'Verifica que la API este disponible',
        responses: {
          200: { description: 'API disponible' }
        }
      }
    },
    "/api/perfiles": {
      get: {
        tags: ['default'],
        summary: "Lista los perfiles del usuario autenticado",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Perfiles encontrados" },
          401: { description: "Token ausente o invalido" }
        }
      }
    },
    "/api/perfiles/{perfilId}/cuentas": {
      parameters: [
        {
          name: "perfilId",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[1-9]\\d*$" }
        }
      ],
      get: {
        tags: ['default'],
        summary: "Lista las cuentas del perfil",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Cuentas encontradas" },
          401: { description: "Token ausente o invalido" },
          404: { description: "Perfil no encontrado" }
        }
      }
    },
    "/api/perfiles/{perfilId}/categorias": {
      parameters: [
        {
          name: "perfilId",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[1-9]\\d*$" }
        }
      ],
      get: {
        tags: ['default'],
        summary: "Lista las categorias del perfil",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Categorias encontradas" },
          401: { description: "Token ausente o invalido" },
          404: { description: "Perfil no encontrado" }
        }
      }
    },
    "/api/perfiles/{perfilId}/transacciones": {
      parameters: [
        {
          name: "perfilId",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[1-9]\\d*$" }
        }
      ],
      get: {
        tags: ['default'],
        summary: "Lista las transacciones del perfil",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Transacciones encontradas" },
          401: { description: "Token ausente o invalido" },
          404: { description: "Perfil no encontrado" }
        }
      }
    },
    "/api/saludo": {
      get: {
        tags: ['default'],
        summary: 'Devuelve un saludo',
        responses: {
          200: {
            description: 'Saludo devuelto correctamente',
            content: {
              "application/json": {
                example: {
                  message: 'Hola desde mi API'
                }
              }
            }
          }
        }
      }
    },
    "/api/yo": {
      get: {
        tags: ['default'],
        summary: 'Devuelve tu nombre y carrera (Nivel 1)',
        responses: {
          200: {
            description: 'Datos personales devueltos con éxito',
            content: {
              "application/json": {
                example: {
                  nombre: "Harim Jander Saavedra Hidalgo",
                  carrera: "Ingeniería de Software con Inteligencia Artificial"
                }
              }
            }
          }
        }
      }
    },
    "/api/edad/{anio}": {
      get: {
        tags: ['default'],
        summary: 'Calcula tu edad según el año de nacimiento (Nivel 2)',
        parameters: [
          {
            name: 'anio',
            in: 'path',
            required: true,
            description: 'Año de nacimiento para calcular la edad',
            schema: {
              type: 'integer'
            },
            example: 2007
          }
        ],
        responses: {
          200: {
            description: 'Edad calculada correctamente',
            content: {
              "application/json": {
                example: {
                  anioNacimiento: 2007,
                  edadCalculada: 19
                }
              }
            }
          },
          400: {
  description: 'Error si el año no es válido',
  content: { "application/json": { example: { error: "El año ingresado no es válido." } } }
}
        }
      }
    },
    "/api/categorias-prueba": {
      get: {
        tags: ['Categoria de prueba'],
        summary: "Lista las categorias de las tablas de prueba",
        responses: {
          200: { description: "Categorias encontradas" }
        }
      },
      post: {
        tags: ['Categoria de prueba'],
        summary: "Crea una categoria de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CategoriaPruebaInput" },
              example: { nombre: "Categoria evidencia" }
            }
          }
        },
        responses: {
          201: { description: "Categoria creada" },
          400: { description: "Datos invalidos" }
        }
      }
    },
    "/api/categorias-prueba/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      ],
      get: {
        tags: ['Categoria de prueba'],
        summary: "Obtiene una categoria de prueba",
        responses: {
          200: { description: "Categoria encontrada" },
          400: { description: "ID invalido" },
          404: { description: "Categoria no encontrada" }
        }
      },
      put: {
        tags: ['Categoria de prueba'],
        summary: "Reemplaza una categoria de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CategoriaPruebaInput" },
              example: { nombre: "Categoria actualizada" }
            }
          }
        },
        responses: {
          200: { description: "Categoria actualizada" },
          400: { description: "Datos invalidos" },
          404: { description: "Categoria no encontrada" }
        }
      },
      patch: {
        tags: ['Categoria de prueba'],
        summary: "Actualiza parcialmente una categoria de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CategoriaPruebaPatch" },
              example: { nombre: "Categoria editada" }
            }
          }
        },
        responses: {
          200: { description: "Categoria actualizada" },
          400: { description: "Datos invalidos o body vacio" },
          404: { description: "Categoria no encontrada" }
        }
      },
      delete: {
        tags: ['Categoria de prueba'],
        summary: "Elimina una categoria de prueba",
        responses: {
          204: { description: "Categoria eliminada" },
          400: { description: "ID invalido" },
          404: { description: "Categoria no encontrada" },
          409: { description: "La categoria tiene productos relacionados" }
        }
      }
    },
    "/api/clientes": {
      get: {
        tags: ['Cliente de prueba'],
        summary: "Lista los clientes de prueba para consultar sus IDs",
        responses: {
          200: { description: "Clientes encontrados" }
        }
      },
      post: {
        tags: ['Cliente de prueba'],
        summary: "Crea un cliente de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ClientePruebaInput" },
              example: { nombre: "Cliente evidencia", correo: "evidencia@example.test" }
            }
          }
        },
        responses: {
          201: { description: "Cliente creado" },
          400: { description: "Datos invalidos" }
        }
      }
    },
    "/api/clientes/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      ],
      get: {
        tags: ['Cliente de prueba'],
        summary: "Obtiene un cliente de prueba",
        responses: {
          200: { description: "Cliente encontrado" },
          400: { description: "ID invalido" },
          404: { description: "Cliente no encontrado" }
        }
      },
      put: {
        tags: ['Cliente de prueba'],
        summary: "Reemplaza un cliente de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ClientePruebaInput" },
              example: { nombre: "Cliente actualizado", correo: "cliente@example.test" }
            }
          }
        },
        responses: {
          200: { description: "Cliente actualizado" },
          400: { description: "Datos invalidos" },
          404: { description: "Cliente no encontrado" }
        }
      },
      patch: {
        tags: ['Cliente de prueba'],
        summary: "Actualiza parcialmente un cliente de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ClientePruebaPatch" },
              example: { nombre: "Cliente editado" }
            }
          }
        },
        responses: {
          200: { description: "Cliente actualizado" },
          400: { description: "Datos invalidos o body vacio" },
          404: { description: "Cliente no encontrado" }
        }
      },
      delete: {
        tags: ['Cliente de prueba'],
        summary: "Elimina un cliente de prueba",
        responses: {
          204: { description: "Cliente eliminado" },
          400: { description: "ID invalido" },
          404: { description: "Cliente no encontrado" },
          409: { description: "El cliente tiene pedidos relacionados" }
        }
      }
    },
    "/api/pedidos": {
      get: {
        tags: ['Pedido de prueba'],
        summary: "Lista los pedidos de prueba",
        responses: {
          200: { description: "Pedidos encontrados" }
        }
      },
      post: {
        tags: ['Pedido de prueba'],
        summary: "Crea un pedido asociado a un cliente de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PedidoPruebaInput" },
              example: { clienteId: 1, total: 25.5, fecha: "2026-12-03T10:00:00-05:00" }
            }
          }
        },
        responses: {
          201: { description: "Pedido creado" },
          400: { description: "Datos invalidos o cliente inexistente" }
        }
      }
    },
    "/api/pedidos/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      ],
      get: {
        tags: ['Pedido de prueba'],
        summary: "Obtiene un pedido de prueba",
        responses: {
          200: { description: "Pedido encontrado" },
          400: { description: "ID invalido" },
          404: { description: "Pedido no encontrado" }
        }
      },
      put: {
        tags: ['Pedido de prueba'],
        summary: "Reemplaza un pedido de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PedidoPruebaInputCompleto" },
              example: { clienteId: 5, total: 25.5, fecha: "2026-12-03T10:00:00-05:00" }
            }
          }
        },
        responses: {
          200: { description: "Pedido actualizado" },
          400: { description: "Datos invalidos o cliente inexistente" },
          404: { description: "Pedido no encontrado" }
        }
      },
      patch: {
        tags: ['Pedido de prueba'],
        summary: "Actualiza parcialmente un pedido de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PedidoPruebaPatch" },
              example: { total: 30 }
            }
          }
        },
        responses: {
          200: { description: "Pedido actualizado" },
          400: { description: "Datos invalidos o cliente inexistente" },
          404: { description: "Pedido no encontrado" }
        }
      },
      delete: {
        tags: ['Pedido de prueba'],
        summary: "Elimina un pedido de prueba",
        responses: {
          204: { description: "Pedido eliminado" },
          400: { description: "ID invalido" },
          404: { description: "Pedido no encontrado" }
        }
      }
    },
    "/api/pruebas": {
      get: {
        tags: ['Registro de prueba'],
        summary: "Lista los registros de la tabla Prueba",
        responses: {
          200: { description: "Registros encontrados" }
        }
      },
      post: {
        tags: ['Registro de prueba'],
        summary: "Crea un registro en la tabla Prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PruebaInput" },
              example: { nombre: "Registro evidencia", fecha: "2026-12-03T10:00:00-05:00" }
            }
          }
        },
        responses: {
          201: { description: "Registro creado" },
          400: { description: "Datos invalidos" }
        }
      }
    },
    "/api/pruebas/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      ],
      get: {
        tags: ['Registro de prueba'],
        summary: "Obtiene un registro de la tabla Prueba",
        responses: {
          200: { description: "Registro encontrado" },
          400: { description: "ID invalido" },
          404: { description: "Registro no encontrado" }
        }
      },
      put: {
        tags: ['Registro de prueba'],
        summary: "Reemplaza un registro de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PruebaInput" },
              example: { nombre: "Registro actualizado", fecha: "2026-12-03T10:00:00-05:00" }
            }
          }
        },
        responses: {
          200: { description: "Registro actualizado" },
          400: { description: "Datos invalidos" },
          404: { description: "Registro no encontrado" }
        }
      },
      patch: {
        tags: ['Registro de prueba'],
        summary: "Actualiza parcialmente un registro de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/PruebaPatch" },
              example: { nombre: "Registro editado" }
            }
          }
        },
        responses: {
          200: { description: "Registro actualizado" },
          400: { description: "Datos invalidos o body vacio" },
          404: { description: "Registro no encontrado" }
        }
      },
      delete: {
        tags: ['Registro de prueba'],
        summary: "Elimina un registro de prueba",
        responses: {
          204: { description: "Registro eliminado" },
          400: { description: "ID invalido" },
          404: { description: "Registro no encontrado" }
        }
      }
    },
    "/api/productos": {
      get: {
        tags: ['Producto de prueba'],
        summary: "Lista productos de prueba",
        parameters: [
          {
            name: "categoriaId",
            in: "query",
            required: false,
            schema: { type: "integer", minimum: 1, maximum: 2147483647 }
          }
        ],
        responses: {
          200: { description: "Productos encontrados" },
          400: { description: "Filtro invalido" }
        }
      },
      post: {
        tags: ['Producto de prueba'],
        summary: "Crea un producto de prueba",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProductoInput" },
              example: {
                nombre: "Parlante JBL Go 3",
                precio: 159.9,
                stock: 12,
                fecha: "2026-12-03T10:00:00-05:00",
                categoriaId: 1
              }
            }
          }
        },
        responses: {
          201: { description: "Producto creado" },
          400: { description: "Datos invalidos o categoria inexistente" }
        }
      }
    },
    "/api/productos/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      ],
      get: {
        tags: ['Producto de prueba'],
        summary: "Obtiene un producto de prueba",
        responses: {
          200: { description: "Producto encontrado" },
          400: { description: "ID invalido" },
          404: { description: "Producto no encontrado" }
        }
      },
      put: {
        tags: ['Producto de prueba'],
        summary: "Reemplaza todos los campos de un producto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProductoInputCompleto" }
            }
          }
        },
        responses: {
          200: { description: "Producto actualizado" },
          400: { description: "Datos invalidos o categoria inexistente" },
          404: { description: "Producto no encontrado" }
        }
      },
      patch: {
        tags: ['Producto de prueba'],
        summary: "Actualiza parcialmente un producto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProductoPatch" },
              example: { stock: 7 }
            }
          }
        },
        responses: {
          200: { description: "Producto actualizado" },
          400: { description: "Datos invalidos o body vacio" },
          404: { description: "Producto no encontrado" }
        }
      },
      delete: {
        tags: ['Producto de prueba'],
        summary: "Elimina un producto de prueba",
        responses: {
          204: { description: "Producto eliminado sin cuerpo de respuesta" },
          400: { description: "ID invalido" },
          404: { description: "Producto no encontrado" }
        }
      }
    }
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      ProductoInput: {
        type: "object",
        required: ["nombre", "precio", "fecha", "categoriaId"],
        properties: {
          nombre: { type: "string", minLength: 3, maxLength: 120 },
          precio: { type: "number", minimum: 0, exclusiveMinimum: true },
          stock: { type: "integer", minimum: 0, maximum: 2147483647, default: 0 },
          fecha: { type: "string", format: "date-time" },
          categoriaId: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      },
      ProductoInputCompleto: {
        allOf: [
          { $ref: "#/components/schemas/ProductoInput" },
          { type: "object", required: ["stock", "fecha", "categoriaId"] }
        ]
      },
      ProductoPatch: {
        type: "object",
        minProperties: 1,
        properties: {
          nombre: { type: "string", minLength: 3, maxLength: 120 },
          precio: { type: "number", minimum: 0, exclusiveMinimum: true },
          stock: { type: "integer", minimum: 0, maximum: 2147483647 },
          fecha: { type: "string", format: "date-time" },
          categoriaId: { type: "integer", minimum: 1, maximum: 2147483647 }
        }
      },
      CategoriaPruebaInput: {
        type: "object",
        required: ["nombre"],
        properties: {
          nombre: { type: "string", minLength: 1 }
        }
      },
      CategoriaPruebaPatch: {
        type: "object",
        minProperties: 1,
        properties: {
          nombre: { type: "string", minLength: 1 }
        }
      },
      ClientePruebaInput: {
        type: "object",
        required: ["nombre", "correo"],
        properties: {
          nombre: { type: "string", minLength: 1 },
          correo: { type: "string", format: "email" }
        }
      },
      ClientePruebaPatch: {
        type: "object",
        minProperties: 1,
        properties: {
          nombre: { type: "string", minLength: 1 },
          correo: { type: "string", format: "email" }
        }
      },
      PedidoPruebaInput: {
        type: "object",
        required: ["clienteId", "total"],
        properties: {
          clienteId: { type: "integer", minimum: 1, maximum: 2147483647 },
          total: { type: "number", exclusiveMinimum: true, minimum: 0 },
          fecha: { type: "string", format: "date-time" }
        }
      },
      PedidoPruebaInputCompleto: {
        allOf: [
          { $ref: "#/components/schemas/PedidoPruebaInput" },
          { type: "object", required: ["fecha"] }
        ]
      },
      PedidoPruebaPatch: {
        type: "object",
        minProperties: 1,
        properties: {
          clienteId: { type: "integer", minimum: 1, maximum: 2147483647 },
          total: { type: "number", exclusiveMinimum: true, minimum: 0 },
          fecha: { type: "string", format: "date-time" }
        }
      },
      PruebaInput: {
        type: "object",
        required: ["nombre", "fecha"],
        properties: {
          nombre: { type: "string", minLength: 1 },
          fecha: { type: "string", format: "date-time" }
        }
      },
      PruebaPatch: {
        type: "object",
        minProperties: 1,
        properties: {
          nombre: { type: "string", minLength: 1 },
          fecha: { type: "string", format: "date-time" }
        }
      }
    }
  }
};