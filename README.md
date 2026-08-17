# API REST - Gestión de Películas y Series

Backend desarrollado como **Evidencia de Aprendizaje 1** para la asignatura **Ingeniería Web II** de la **IU Digital de Antioquia**.

El proyecto implementa una API REST para administrar información relacionada con películas y series utilizando **Node.js, Express, MongoDB Atlas y Mongoose**.

---

## Objetivo

Desarrollar una API REST utilizando JavaScript del lado del servidor con Node.js, permitiendo administrar los módulos definidos en el caso de estudio:

- Géneros
- Directores
- Productoras
- Tipos
- Media (películas y series)

---

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Express Validator
- CORS
- Dotenv
- Postman
- Git
- GitHub

---

## Arquitectura del proyecto

```text
peliculas-backend/
│
├── postman/
│   └── IU-Digital-API-Peliculas.postman_collection.json
│
├── src/
│   ├── controllers/
│   │   ├── director.controller.js
│   │   ├── genero.controller.js
│   │   ├── media.controller.js
│   │   ├── productora.controller.js
│   │   └── tipo.controller.js
│   │
│   ├── db/
│   │   └── connection.js
│   │
│   ├── helpers/
│   │   ├── validarReferenciasMedia.js
│   │   └── verificarUsoEnMedia.js
│   │
│   ├── middlewares/
│   │   ├── error.middleware.js
│   │   └── validation.middleware.js
│   │
│   ├── models/
│   │   ├── Director.js
│   │   ├── Genero.js
│   │   ├── Media.js
│   │   ├── Productora.js
│   │   └── Tipo.js
│   │
│   ├── routes/
│   │   ├── director.routes.js
│   │   ├── genero.routes.js
│   │   ├── media.routes.js
│   │   ├── productora.routes.js
│   │   └── tipo.routes.js
│   │
│   ├── validators/
│   │   ├── director.validators.js
│   │   ├── genero.validators.js
│   │   ├── media.validators.js
│   │   ├── productora.validators.js
│   │   └── tipo.validators.js
│   │
│   └── app.js
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Módulos de la API

### Géneros

Permite crear, consultar, actualizar y eliminar géneros asociados a las producciones audiovisuales.

Información manejada:

- Nombre
- Estado: `Activo` o `Inactivo`
- Descripción
- Fecha de creación
- Fecha de actualización

---

### Directores

Permite administrar los directores relacionados con las películas y series.

Información manejada:

- Nombres
- Estado: `Activo` o `Inactivo`
- Fecha de creación
- Fecha de actualización

---

### Productoras

Permite administrar las empresas productoras asociadas a las producciones audiovisuales.

Información manejada:

- Nombre
- Estado: `Activo` o `Inactivo`
- Slogan
- Descripción
- Fecha de creación
- Fecha de actualización

---

### Tipos

Permite administrar los diferentes tipos de producciones audiovisuales.

Ejemplos:

- Película
- Serie

Información manejada:

- Nombre
- Descripción
- Fecha de creación
- Fecha de actualización

---

### Media

Permite administrar películas y series relacionándolas con los módulos de Género, Director, Productora y Tipo.

Información manejada:

- Serial único
- Título
- Sinopsis
- URL única
- Imagen de portada
- Año de estreno
- Género
- Director
- Productora
- Tipo
- Fecha de creación
- Fecha de actualización

---

## Reglas de negocio

La API implementa diferentes reglas para conservar la integridad de la información:

- El serial de una producción debe ser único.
- La URL de una producción debe ser única.
- Solo se pueden asociar géneros en estado `Activo`.
- Solo se pueden asociar directores en estado `Activo`.
- Solo se pueden asociar productoras en estado `Activo`.
- El tipo seleccionado debe existir en la base de datos.
- No se permite eliminar un género asociado a una producción.
- No se permite eliminar un director asociado a una producción.
- No se permite eliminar una productora asociada a una producción.
- No se permite eliminar un tipo asociado a una producción.
- Se validan los identificadores MongoDB enviados mediante la API.
- Se validan los campos requeridos antes de ejecutar las operaciones.
- Se implementa manejo centralizado de errores.

---

## Códigos HTTP utilizados

La API utiliza códigos HTTP de acuerdo con el resultado de cada operación.

| Código | Descripción |
|---|---|
| `200` | Operación realizada correctamente |
| `201` | Recurso creado correctamente |
| `400` | Datos enviados incorrectos o regla de negocio incumplida |
| `404` | Recurso no encontrado |
| `409` | Conflicto, por ejemplo valores únicos duplicados o relaciones en uso |
| `500` | Error interno del servidor |

---

## Endpoints

### Estado de la API

```http
GET /api/health
```

Permite comprobar que el servidor se encuentra funcionando.

---

### Géneros

```http
GET    /api/generos
GET    /api/generos/:id
POST   /api/generos
PUT    /api/generos/:id
DELETE /api/generos/:id
```

---

### Directores

```http
GET    /api/directores
GET    /api/directores/:id
POST   /api/directores
PUT    /api/directores/:id
DELETE /api/directores/:id
```

---

### Productoras

```http
GET    /api/productoras
GET    /api/productoras/:id
POST   /api/productoras
PUT    /api/productoras/:id
DELETE /api/productoras/:id
```

---

### Tipos

```http
GET    /api/tipos
GET    /api/tipos/:id
POST   /api/tipos
PUT    /api/tipos/:id
DELETE /api/tipos/:id
```

---

### Media

```http
GET    /api/media
GET    /api/media/:id
POST   /api/media
PUT    /api/media/:id
DELETE /api/media/:id
```

---

## Relaciones entre módulos

El módulo **Media** utiliza referencias de MongoDB mediante `ObjectId` para relacionar una producción con:

```text
Media
│
├── Género
├── Director
├── Productora
└── Tipo
```

Mongoose utiliza `populate()` para recuperar la información relacionada y devolver objetos completos en las respuestas de la API.

Ejemplo conceptual:

```json
{
  "titulo": "Blade Runner 2049",
  "genero": {
    "nombre": "Ciencia ficción",
    "estado": "Activo"
  },
  "director": {
    "nombres": "Denis Villeneuve",
    "estado": "Activo"
  },
  "productora": {
    "nombre": "Warner Bros.",
    "estado": "Activo"
  },
  "tipo": {
    "nombre": "Película"
  }
}
```

---

## Instalación del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/maicolmadrid-alt/peliculas-backend.git
```

> La URL será reemplazada por la dirección del repositorio de GitHub del proyecto.

### 2. Ingresar al directorio

```bash
cd peliculas-backend
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo llamado:

```text
.env
```

tomando como referencia:

```text
.env.example
```

Configurar:

```env
PORT=4000
MONGODB_URI=TU_CADENA_DE_CONEXION_MONGODB
```

El archivo `.env` contiene información privada y no debe ser incluido en el repositorio.

### 5. Iniciar la aplicación

```bash
npm start
```

Si la conexión es correcta, la aplicación mostrará mensajes similares a:

```text
MongoDB conectado correctamente: peliculas_db
Servidor ejecutándose en http://localhost:4000
```

---

## Comprobar funcionamiento

Con la aplicación ejecutándose, se puede comprobar el estado del servidor utilizando:

```http
GET http://localhost:4000/api/health
```

Respuesta esperada:

```json
{
  "ok": true,
  "message": "API de películas funcionando"
}
```

---

## Base de datos

El proyecto utiliza **MongoDB Atlas** como servicio de base de datos en la nube.

La conexión se realiza mediante **Mongoose** utilizando la variable de entorno:

```text
MONGODB_URI
```

La base de datos utilizada por el proyecto es:

```text
peliculas_db
```

Las colecciones son administradas automáticamente por Mongoose a partir de los modelos definidos en el Backend.

---

## Validaciones

Las solicitudes recibidas por la API son verificadas antes de llegar a la lógica principal de cada operación.

Entre las validaciones implementadas se encuentran:

- Campos obligatorios.
- Estados permitidos.
- Identificadores MongoDB válidos.
- URLs válidas.
- Valores únicos.
- Existencia de entidades relacionadas.
- Estado activo de determinadas entidades.
- Protección de relaciones antes de eliminar registros.

Las validaciones de las solicitudes utilizan **Express Validator**, mientras que Mongoose también aplica reglas definidas en los esquemas.

---

## Manejo de errores

La aplicación cuenta con un middleware centralizado para gestionar diferentes tipos de errores.

Entre ellos:

- Errores de validación.
- Identificadores MongoDB inválidos.
- Valores únicos duplicados.
- Recursos inexistentes.
- Conflictos de integridad.
- Errores internos del servidor.

Las respuestas mantienen una estructura JSON consistente para facilitar su consumo desde aplicaciones cliente.

---

## Pruebas con Postman

El proyecto incluye una colección de Postman ubicada en:

```text
postman/IU-Digital-API-Peliculas.postman_collection.json
```

La colección puede importarse directamente desde Postman.

Incluye pruebas para:

- Estado general de la API.
- CRUD de Géneros.
- CRUD de Directores.
- CRUD de Productoras.
- CRUD de Tipos.
- CRUD de Media.
- Relaciones entre módulos.
- Serial duplicado.
- URL duplicada.
- Género inactivo.
- Director inactivo.
- Productora inactiva.
- Protección de Género en uso.
- Protección de Director en uso.
- Protección de Productora en uso.
- Protección de Tipo en uso.

La colección utiliza variables para reutilizar identificadores entre diferentes solicitudes.

Variable principal:

```text
baseUrl = http://localhost:4000
```

---

## Ejemplo de creación de una producción

```http
POST /api/media
```

Body de ejemplo:

```json
{
  "serial": "MOV-001",
  "titulo": "Blade Runner 2049",
  "sinopsis": "Un blade runner descubre un secreto que puede alterar el futuro de la humanidad.",
  "url": "https://example.com/peliculas/blade-runner-2049",
  "imagen": "https://example.com/images/blade-runner-2049.jpg",
  "anioEstreno": 2017,
  "genero": "ID_GENERO",
  "director": "ID_DIRECTOR",
  "productora": "ID_PRODUCTORA",
  "tipo": "ID_TIPO"
}
```

---

## Seguridad

Las credenciales de acceso a MongoDB Atlas se almacenan mediante variables de entorno.

El archivo:

```text
.env
```

está incluido en `.gitignore`, por lo que no debe ser enviado al repositorio de GitHub.

El repositorio únicamente incluye:

```text
.env.example
```

como referencia para indicar cuáles variables necesita la aplicación.

Nunca se deben publicar usuarios, contraseñas ni cadenas privadas de conexión a MongoDB Atlas.

---

## Control de versiones

El proyecto utiliza **Git** para mantener el historial de cambios y **GitHub** como repositorio remoto.

La rama principal utilizada es:

```text
main
```

---

## Autor

**Maicol Madrid**

IU Digital de Antioquia  
Ingeniería Web II

---

## Evidencia de Aprendizaje 1

**API REST - Node.js**

Proyecto académico para la gestión de películas y series mediante una arquitectura Backend basada en servicios REST.