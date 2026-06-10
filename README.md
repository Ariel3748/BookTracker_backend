# BookTracker — Backend

API REST para **BookTracker**, una aplicación para registrar y gestionar tu colección de libros personal. Permite llevar un seguimiento de los libros leídos, en lectura o pendientes, con calificaciones y comentarios, asociados a la cuenta de cada usuario.

## Tecnologías

- **Node.js** + **Express** — servidor y manejo de rutas
- **Sequelize** — ORM para la base de datos
- **MySQL** — base de datos relacional
- **bcrypt** — hasheo de contraseñas
- **JSON Web Token (JWT)** — autenticación mediante cookies httpOnly
- **Joi** — validación de datos de entrada
- **dotenv** — manejo de variables de entorno
- **cors** — configuración de acceso desde el frontend

## Estructura del proyecto

```
├── config/
│   └── config.json          # Configuración de la base de datos por entorno
├── models/
│   ├── index.js             # Inicialización de Sequelize
│   ├── libros.js            # Modelo Libros
│   ├── usuario.js           # Modelo Usuario
│   └── categoria.js         # Modelo Categoria
├── controller/
│   ├── librosController.js  # Lógica de negocio para libros
│   ├── usuariosController.js# Lógica de negocio para usuarios
│   └── authController.js    # Registro, login y autenticación
├── rutas/
│   ├── libros.router.js     # Endpoints de libros
│   ├── usuario.router.js    # Endpoints de usuarios
│   └── auth.router.js       # Endpoints de autenticación
├── middleware/
│   ├── validarLibro.js      # Validación de datos de libros con Joi
│   ├── validarUsuario.js    # Validación de datos de usuarios con Joi
│   └── verificarToken.js    # Middleware de autenticación JWT
├── .env                     # Variables de entorno (no incluido en el repo)
└── app.js                   # Entrada principal del servidor
```

## Modelos y relaciones

- Un **Usuario** puede tener muchos **Libros** (relación muchos a muchos a través de `UsuarioLibro`)
- Un **Libro** pertenece a una **Categoría**
- Una **Categoría** puede tener muchos **Libros**

## Endpoints

### Autenticación — `/auth`

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/register` | Registro de nuevo usuario |
| POST | `/auth/login` | Inicio de sesión, devuelve JWT en cookie httpOnly |

### Usuarios — `/usuarios`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/usuarios` | Listar todos los usuarios | ✅ |
| GET | `/usuarios/:id` | Obtener usuario por ID | ✅ |
| PUT | `/usuarios/:id` | Editar usuario | ✅ |
| DELETE | `/usuarios/:id` | Eliminar usuario | ✅ |
| GET | `/usuarios/:id/libros` | Obtener libros de un usuario | ✅ |
| POST | `/usuarios/agregarLibro` | Asociar un libro a un usuario | ✅ |

### Libros — `/libros`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/libros` | Listar todos los libros | ❌ |
| GET | `/libros/:id` | Obtener libro por ID | ❌ |
| GET | `/libros/category/:idCategoria` | Listar libros por categoría | ❌ |
| POST | `/libros` | Crear nuevo libro | ✅ |
| PUT | `/libros/:id` | Editar libro | ✅ |
| DELETE | `/libros/:id` | Eliminar libro | ✅ |

## Instalación y uso

### 1. Clonar el repositorio

```bash
git clone <url-del-repo>
cd booktracker-backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
JWT_SECRET=tu_clave_secreta_larga_y_random
JWT_EXPIRES_IN=24h
NODE_ENV=development
```

### 4. Configurar la base de datos

Editar `config/config.json` con los datos de tu base de datos MySQL:

```json
{
  "development": {
    "username": "root",
    "password": "tu_password",
    "database": "booktracker",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

### 5. Iniciar el servidor

```bash
node app.js
```

El servidor corre en `http://localhost:3000`. Sequelize sincroniza los modelos con la base de datos automáticamente al iniciar.

## Autenticación

Las rutas protegidas requieren una sesión activa. Al hacer login exitoso, el servidor setea una cookie `httpOnly` con el JWT. Desde el frontend, todos los requests deben enviarse con `credentials: 'include'` para que el navegador adjunte la cookie automáticamente.

```javascript
fetch('http://localhost:3000/usuarios', {
  credentials: 'include'
})
```
