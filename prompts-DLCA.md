# Prompts Iniciales - DLCA

## 1. **Descripción del ejercicio**

Este ejercicio tiene como objetivo la creación de dos endpoints clave para manipular la lista de candidatos en una aplicación que emplea una interfaz tipo kanban. La tarea consiste en:
1. Crear el endpoint **GET /positions/:id/candidates** que obtiene la lista de candidatos para una posición específica, mostrando su nombre, la etapa actual en el proceso de entrevistas y la puntuación promedio de todas las entrevistas realizadas.
2. Crear el endpoint **PUT /candidates/:id/stage** que actualiza la etapa del candidato en el proceso de entrevistas.

## 2. **Inicio de la implementación**

Empecé la implementación creando los controladores y las rutas para los dos endpoints. Para manejar las rutas de los candidatos y las posiciones, creé dos archivos de rutas en la carpeta `routes`:
- **candidateRoutes.ts**: Para manejar las rutas relacionadas con los candidatos, incluyendo `PUT /candidates/:id/stage`.
- **positionRoutes.ts**: Para manejar la nueva ruta `GET /positions/:id/candidates`.

## 3. **Desarrollo de Endpoints**

- **GET /positions/:id/candidates**
  Implementé el controlador `getCandidatesByPosition` que obtiene todos los candidatos asociados a una posición. El controlador realiza una consulta a la base de datos utilizando Prisma para recuperar los candidatos, la etapa del proceso y la puntuación promedio de las entrevistas.

- **PUT /candidates/:id/stage**
  Implementé el controlador `updateCandidateStage` que actualiza la fase en la que se encuentra el candidato. Este endpoint recibe un `id` de candidato y una nueva etapa del proceso de entrevistas.

## 4. **Configuración de rutas**

En este paso, definí las rutas correspondientes en los archivos `positionRoutes.ts` y `candidateRoutes.ts`:

1. **Rutas para las posiciones**:  
   Definí la ruta `GET /positions/:id/candidates` en `positionRoutes.ts`.

2. **Rutas para los candidatos**:  
   Definí la ruta `PUT /candidates/:id/stage` en `candidateRoutes.ts`.

## 5. **Integración en `index.ts`**

Al integrar las rutas de los endpoints en el archivo `index.ts`, me aseguré de que Express maneje las solicitudes a las rutas de los candidatos y las posiciones.

```ts
// Integración de rutas en index.ts
app.use('/positions', positionRoutes); // Nueva ruta para las posiciones
app.use('/candidates', candidateRoutes); // Ruta para los candidatos
