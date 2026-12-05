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
- `GET /api/auth/perfil` verifica el token y devuelve el usuario y sus perfiles.
- Las rutas `/api/perfiles/...` y las escrituras (`POST`, `PUT`, `PATCH`, `DELETE`) de `/api/productos` requieren autenticacion. Las lecturas de productos permanecen publicas.
- En local, configura un `JWT_SECRET` largo y aleatorio en `.env`; no subas ese archivo al repositorio. Render genera `JWT_SECRET` mediante el blueprint.

## CRUD de tablas de prueba (PPT)
- El recurso principal es la tabla existente `public."Producto"`, relacionada con `public."Categoria"`. Las tablas `Cliente`, `Pedido` y `Prueba` del seed también se modelan en `public`.
- Configura `DATABASE_URL` para la misma rama Neon donde existen esas tablas.
- Ejecuta `npm run db:setup:producto` para añadir `stock` y `fecha` a `public."Producto"` sin borrar registros ni crear tablas nuevas.
- Ejecuta `npm run prisma:generate` y luego `npm run db:seed` para completar/reutilizar los datos de las cinco tablas de prueba sin borrar filas.
- Swagger en `/api-docs` agrupa los endpoints por tabla: `Categoria`, `Cliente`, `Pedido`, `Producto` y `Prueba`. Cada grupo incluye GET de lista y por ID, POST, PUT, PATCH y DELETE.
- Los GET de los retos (`/api/saludo`, `/api/yo` y `/api/edad/{anio}`) permanecen en `default`. Pedido requiere un `clienteId` existente y Producto una `categoriaId` existente.
- Los POST responden 201, las actualizaciones 200, los DELETE 204, los datos inválidos 400, los IDs inexistentes 404 y los borrados bloqueados por relaciones 409.

## Render
- El blueprint `../render.yaml` configura Root Directory `Backend`, Build Command `npm ci && npm run prisma:generate`, Start Command `npm start` y health check en `/api/health`.
- Para desplegar, conecta el repositorio en Render usando Blueprint y configura `DATABASE_URL` con la URL de Neon de producción. Render genera `JWT_SECRET` automáticamente.
- Las variables de servicios opcionales (Groq, Azure Speech y Vision Aula) se agregan en Render solo si se van a usar.
- El despliegue no ejecuta migraciones ni el seed automáticamente; así se evita modificar datos de Neon al publicar.

## Importante
- NO correr `prisma migrate reset`: puede borrar el esquema `lukita`.
- Las tablas financieras reales permanecen en `lukita`; el CRUD de clase usa las tablas ya existentes en `public`.
- Si `lukita.perfiles` no tiene la columna `ruc`: `alter table lukita.perfiles add column ruc varchar(11);`
