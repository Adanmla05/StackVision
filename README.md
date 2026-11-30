# Orígenes SV — Sistema de gestión de restaurante

Orígenes SV es una aplicación web que reúne las operaciones de un restaurante salvadoreño. Desde el sistema, el personal puede registrar ventas, controlar el dinero en caja, consultar ingredientes y administrar compras y planillas. Cada empleado ingresa con su usuario y contraseña y accede a las funciones que le corresponden según su rol.

## Módulos del sistema

| Módulo | ¿Qué permite hacer? |
| --- | --- |
| Ventas y facturación | Seleccionar productos del menú, registrar el pago de un pedido y consultar las ventas. |
| Caja y flujos | Abrir la caja con un monto inicial, registrar entradas y salidas de dinero y cerrar el turno. |
| Inventario y recetas | Consultar las existencias por sucursal y definir los ingredientes y cantidades de cada receta. |
| Compras y proveedores | Registrar compras de insumos, consultar deudas con proveedores y registrar abonos. |
| Recursos humanos y nómina | Administrar empleados y puestos, calcular planillas y consultar su detalle. |

## Cómo funciona el proyecto

Cuando un cajero registra una venta, el pedido pasa por tres partes del sistema:

1. El **frontend** muestra el menú y permite seleccionar los productos. Está desarrollado con React, Vite y Bootstrap.
2. El **backend** recibe el pedido, verifica los permisos del usuario y procesa la venta. Está desarrollado con Node.js y Express.
3. La **base de datos** guarda la venta para que pueda consultarse después. El proyecto utiliza SQL Server y se conecta mediante Sequelize.

## Organización de las carpetas

El código de la aplicación se encuentra en `sistemaRestauranteOSV/`.

- `frontend/` contiene las pantallas, los estilos y las imágenes.
- `backend/` contiene el servidor, las reglas de cada módulo y las pruebas.
- `database/` contiene los archivos que crean las tablas y cargan los datos de demostración.
- `docs/` contiene la documentación técnica y la bitácora del proyecto.

## Cómo ejecutar el proyecto

Necesitás **Node.js 22.12 o superior**, **npm** y una instancia de **SQL Server** en ejecución. Los siguientes pasos usan PowerShell y parten de la carpeta principal, donde se encuentran `LICENSE` y `sistemaRestauranteOSV/`.

### 1. Crear la base de datos

Abrí SQL Server Management Studio, conectate a tu servidor y ejecutá esta consulta:

```sql
CREATE DATABASE origenes_prueba_migraciones;
```

### 2. Configurar el backend

Abrí una terminal en la carpeta principal y ejecutá:

```powershell
cd sistemaRestauranteOSV/backend
npm ci
Copy-Item .env.example .env
```

Abrí el archivo `backend/.env` que acabás de crear y completá estos valores:

| Variable | Qué debés ingresar |
| --- | --- |
| `DB_HOST` y `DB_PORT` | La dirección y el puerto TCP de SQL Server. El archivo de ejemplo usa `localhost` y `1434`. Usá el puerto de tu instalación. |
| `DB_NAME` | El nombre de la base creada en el paso anterior: `origenes_prueba_migraciones`. |
| `DB_USER` y `DB_PASSWORD` | Las credenciales de SQL Server con permisos para crear tablas y cargar datos. |
| `JWT_SECRET` | Una clave privada larga que el sistema usará para firmar las sesiones. |
| `SEED_PASSWORD` | La contraseña que querés usar para entrar con los usuarios de demostración. Quitá el `#` al inicio de esa línea antes de guardar. |
| `PORT` | El puerto del backend. Conservá `3000` para que coincida con la configuración del frontend. |

### 3. Crear las tablas y cargar datos de ejemplo

Desde la misma terminal de `backend`, ejecutá en orden:

```powershell
npm run db:migrate
npm run db:seed
```

El primer comando crea las tablas. El segundo carga usuarios, productos y operaciones de ejemplo. Ejecutá la carga de datos una sola vez sobre la base recién preparada.

Para configurar la cuenta que usará la aplicación durante su funcionamiento:

1. Abrí `database/scripts/configurar-usuario-app.sql` en SQL Server Management Studio.
2. Seleccioná la base del proyecto, asigná una contraseña a `@clave` y ejecutá el script con la cuenta de mantenimiento.
3. En `backend/.env`, completá `DB_APP_USER` y `DB_APP_PASSWORD`. Si usaste el nombre de base del ejemplo, el usuario será `stackvision_app_origenes_prueba_migraciones`.

### 4. Iniciar el backend

En la terminal de `backend`, ejecutá:

```powershell
npm run dev
```

Dejá abierta esta terminal. Para comprobar que el servidor está funcionando, abrí la [página de estado de la API](http://localhost:3000/api/health). Deberías ver el mensaje `API Restaurante Orígenes SV funcionando`.

### 5. Iniciar el frontend

Abrí una **segunda terminal** en la carpeta principal del proyecto y ejecutá:

```powershell
cd sistemaRestauranteOSV/frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Abrí la dirección que aparezca en la terminal. Normalmente será [http://localhost:5173](http://localhost:5173).

### 6. Iniciar sesión

- **Usuario de demostración:** `carlos.hernandez`
- **Contraseña:** la que asignaste a `SEED_PASSWORD` antes de cargar los datos.

**Para volver a abrir el sistema otro día**, iniciá SQL Server y ejecutá `npm run dev` en dos terminales: una dentro de `backend/` y otra dentro de `frontend/`.

## Documentación y licencia

- [Consultar la documentación técnica del sistema](sistemaRestauranteOSV/docs/tecnica/DOCUMENTACION_TECNICA_sistemaRestauranteOSV.pdf)
- [Leer la licencia MIT del proyecto](LICENSE)# StackVision
