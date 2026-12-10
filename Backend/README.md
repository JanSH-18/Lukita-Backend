# Lukita - Backend (unido)

Node.js + Express 5 + Prisma 7 (adapter Neon) con esquema `lukita`.
Incluye Swagger en `/api-docs` y los retos de clase en `/api/saludo`, `/api/yo`, `/api/edad/:anio`.

## Arrancar
1. `cp .env.example .env` y completar `DATABASE_URL` (Neon, sin `?schema=`) y `JWT_SECRET`.
2. `npm install`
3. `npx prisma generate`
4. `npm run dev`

## Autenticacion JWT
- `POST /api/auth/registro` crea una cuenta y devuelve un token; `POST /api/auth/login` lo devuelve para una cuenta existente.
- En Swagger (`/api-docs`), usa **Authorize** y pega solo el token, sin escribir `Bearer ` delante.
- `GET /api/auth/perfil` verifica el token y devuelve el usuario, el rol y sus perfiles.
- El registro asigna `usuario`; el cliente no puede enviar ni cambiar su rol. En los CRUD de las tablas de clase, `usuario` puede leer y crear; solo `admin` puede editar o eliminar. Sin token responde 401 y, si un usuario intenta editar o borrar, 403.
- Las rutas financieras `/api/perfiles/...` siguen protegidas y verifican la propiedad del perfil.
- En local, configura un `JWT_SECRET` largo y aleatorio en `.env`; no subas ese archivo al repositorio. Render genera `JWT_SECRET` mediante el blueprint.

## CRUD de tablas de prueba (PPT)
- El recurso principal es la tabla existente `public."Producto"`, relacionada con `public."Categoria"`. Las tablas `Cliente`, `Pedido` y `Prueba` del seed también se modelan en `public`.
- Configura `DATABASE_URL` para la misma rama Neon donde existen esas tablas.
- Ejecuta `npm run db:setup:producto` para añadir `stock` y `fecha` a `public."Producto"` sin borrar registros ni crear tablas nuevas.
- Ejecuta `npm run prisma:generate` y luego `npm run db:seed` para completar/reutilizar los datos de las cinco tablas de prueba sin borrar filas.
- El listado de productos acepta `page` (desde 1), `limit` (1-100), `categoriaId` y `nombre`. Devuelve `{ data, meta }` e incluye la categoria relacionada.
- Swagger en `/api-docs` agrupa los endpoints por tabla y documenta paginacion, filtros, bearer JWT y permisos.
- Los GET de los retos (`/api/saludo`, `/api/yo` y `/api/edad/{anio}`) permanecen en `default`. Pedido requiere un `clienteId` existente y Producto una `categoriaId` existente.
- Los POST responden 201, las actualizaciones 200, los DELETE 204, los datos inválidos 400, los IDs inexistentes 404 y los borrados bloqueados por relaciones 409.

### Matriz de permisos
Aplica a los CRUD protegidos de productos, categorias, clientes, pedidos y pruebas (con solicitud y datos válidos):

| Rol | GET | POST | PUT/PATCH | DELETE |
| --- | --- | --- | --- | --- |
| Sin token | 401 | 401 | 401 | 401 |
| `usuario` | 200 | 201 | 403 | 403 |
| `admin` | 200 | 201 | 200 | 204 |

## Migraciones y cuenta admin
- Aplica las migraciones con `npm run prisma:migrate:deploy` usando la `DATABASE_URL` de la base elegida; luego ejecuta `npm run prisma:generate`.
- Las migraciones agregan `lukita.usuarios.rol` por defecto como `usuario` y verifican la FK `public."Producto".categoriaId` -> `public."Categoria".id`. No elevan usuarios existentes.
- Para asignar un admin de prueba, registra primero la cuenta y ejecuta en la base: `UPDATE lukita.usuarios SET rol = 'admin' WHERE lower(email) = lower('correo-de-prueba@example.test');`. Vuelve a iniciar sesion para obtener un JWT con el nuevo rol.

## Postman
- Importa la colección `postman/Lukita API.postman_collection.json` y un entorno de `postman/environments/`.
- Los exports para la entrega también están en `../postman/` en la raíz del repositorio, organizados por recurso con entornos Local y Render.
- La colección contiene pruebas de autenticación, permisos, paginación, filtros, FK y relación Producto-Categoria; los logins guardan `tokenUsuario` y `tokenAdmin` en el entorno activo.
- Configura `userEmail`, `userPassword`, `adminEmail` y `adminPassword` con las cuentas de prueba del entorno antes de correr la colección; las contraseñas y tokens son secretos y no deben exportarse.

## Render
- El blueprint `../render.yaml` configura Root Directory `Backend`, Build Command `npm ci && npm run prisma:generate`, Start Command `npm start` y health check en `/api/health`.
- Para desplegar, conecta el repositorio en Render usando Blueprint y configura `DATABASE_URL` con la URL de Neon de producción. Render genera `JWT_SECRET` automáticamente.
- Aplica las migraciones a la base elegida antes de probar la nueva version; el build no las ejecuta automaticamente.
- Las variables de servicios opcionales (Groq, Azure Speech y Vision Aula) se agregan en Render solo si se van a usar.
- El despliegue no ejecuta migraciones ni el seed automáticamente; así se evita modificar datos de Neon al publicar.

## Importante
- NO correr `prisma migrate reset`: puede borrar el esquema `lukita`.
- Las tablas financieras reales permanecen en `lukita`; el CRUD de clase usa las tablas ya existentes en `public`.
- Si `lukita.perfiles` no tiene la columna `ruc`: `alter table lukita.perfiles add column ruc varchar(11);`
