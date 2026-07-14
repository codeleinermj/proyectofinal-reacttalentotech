# SneackShop

E-commerce de zapatillas hecho con React + Vite + Firebase (Firestore + Auth).

## Stack

- React 19 + React Router 7
- Firebase (Firestore para productos, Auth para el panel admin)
- Vite

## Desarrollo local

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Copiar `.env.example` a `.env` y completar con las credenciales de tu propio proyecto de Firebase (Firestore + Authentication con email/contraseña habilitados).

3. Levantar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

## Panel de administración

`/admin/login` — requiere un usuario creado manualmente en Firebase Authentication. Desde `/admin/dashboard` se pueden cargar nuevos productos.

## Seed de productos

`scripts/seed-products.mjs` carga productos de ejemplo directo a Firestore usando las credenciales de un usuario admin:

```bash
node scripts/seed-products.mjs <email> <password>
```
