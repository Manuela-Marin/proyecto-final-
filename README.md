# Proyecto final de Computacion en Internet 2

## Aplicacion de gestion del gym
## integrantes: Alejandro Rendon y Manuela Marin
La aplicacion esta divida en dos modulos:
 * Backend: Que tiene toda la parte del servidor en sprintBoot
 * Frontend: Tiene las vistas hechas en react

 # FitApp — Gestor de Actividad Física
## Integrantes: Alejandro Rendon y Manuela Marin
> Proyecto final de Computación en Internet 2  
> Aplicación web full-stack para la gestión integral de un gimnasio: rutinas, ejercicios, eventos, progreso personal y mensajería en tiempo real.

---

## Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
- [Stack Tecnológico](#-stack-tecnológico)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Funcionalidades](#-funcionalidades)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Ejecución](#-instalación-y-ejecución)
  - [Backend](#ejecutar-el-backend)
  - [Frontend](#ejecutar-el-frontend)
- [Credenciales de Prueba](#-credenciales-de-prueba)
- [Endpoints REST](#-endpoints-rest)
- [Base de Datos](#-base-de-datos)
- [Autenticación y Seguridad](#-autenticación-y-seguridad)
- [Pruebas](#-pruebas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
---

## Descripción General

FitApp es una aplicación web de gestión de actividad física diseñada para gimnasios. Permite a los usuarios registrar su progreso de entrenamiento, explorar rutinas y ejercicios, inscribirse en eventos y comunicarse en tiempo real con otros miembros.

La plataforma cuenta con tres niveles de acceso:

| Rol | Descripción |
|-----|-------------|
| **ADMIN** | Acceso total: gestión de usuarios, roles, ejercicios, rutinas y eventos |
| **COACH** | Puede crear y editar rutinas, ejercicios y eventos |
| **USER** | Puede consultar contenido y registrar su progreso personal |

---

## Arquitectura del Proyecto

```
fitapp/
├── backend/          # API REST con Spring Boot
│   └── src/
│       ├── main/java/com/icesi/tallerJPA/
│       │   ├── api/          # DTOs, mappers (MapStruct)
│       │   ├── config/       # Seguridad, WebSocket, Swagger
│       │   ├── controller/   # Controladores MVC y REST
│       │   ├── entity/       # Entidades JPA
│       │   ├── repository/   # Repositorios Spring Data
│       │   ├── security/     # JWT, filtros, UserDetails
│       │   └── service/      # Lógica de negocio
│       └── test/             # Pruebas unitarias JUnit 5 + Mockito
│
└── frontend/
    └── Gestor-De-Actividad-Fisica/   # SPA con React + TypeScript
        └── src/
            ├── components/   # Componentes reutilizables
            ├── context/      # Redux slices y store
            ├── hooks/        # Custom hooks (React Query)
            ├── router/       # Rutas protegidas
            ├── services/     # Axios + WebSocket
            ├── types/        # Interfaces TypeScript
            ├── views/        # Páginas de la aplicación
            └── wrappers/     # HOCs (layouts, rutas protegidas)
```

La comunicación entre capas sigue el patrón:

```
React (Vite) ←→ Axios / STOMP  ←→  Spring Boot REST API  ←→  H2 (in-memory DB)
```

---

## Stack Tecnológico

### Backend

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| **Java** | 21 | Lenguaje principal |
| **Spring Boot** | 3.2.5 | Framework web |
| **Spring Security** | 6.x | Autenticación y autorización |
| **Spring Data JPA** | 3.x | Persistencia con Hibernate |
| **Spring WebSocket** | 3.x | Mensajería en tiempo real (STOMP) |
| **H2 Database** | Runtime | Base de datos en memoria |
| **JWT (jjwt)** | 0.11.5 | Tokens de autenticación |
| **MapStruct** | 1.6.3 | Mapeo entre entidades y DTOs |
| **Lombok** | Latest | Reducción de código boilerplate |
| **Thymeleaf** | 3.x | Motor de plantillas MVC |
| **Springdoc OpenAPI** | 2.5.0 | Documentación Swagger UI |
| **JaCoCo** | 0.8.12 | Cobertura de código |
| **JUnit 5 + Mockito** | Latest | Pruebas unitarias |
| **Maven** | 3.9.14 | Gestión de dependencias y build |

### Frontend

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| **React** | 19.x | Librería UI |
| **TypeScript** | 6.0.x | Tipado estático |
| **Vite** | 8.x | Bundler y servidor de desarrollo |
| **Material UI (MUI)** | 9.x | Componentes de interfaz |
| **Redux Toolkit** | 2.x | Gestión de estado global |
| **Redux Persist** | 6.x | Persistencia del estado (auth) |
| **React Router DOM** | 7.x | Enrutamiento SPA |
| **TanStack Query** | 5.x | Caché y sincronización de datos del servidor |
| **Axios** | 1.x | Cliente HTTP |
| **@stomp/stompjs** | 7.x | Cliente WebSocket STOMP |
| **SockJS-client** | 1.x | Fallback WebSocket |
| **jwt-decode** | 4.x | Decodificación de tokens JWT |
| **ESLint** | 10.x | Linting de código |
| **Husky** | 8.x | Git hooks (pre-commit, pre-push) |

---

## Funcionalidades

### Módulo de Autenticación
- Registro de usuarios con validación de formulario
- Login con JWT (token persistido en localStorage vía Redux Persist)
- Logout con limpieza completa del estado
- Rutas protegidas por rol (`ADMIN`, `COACH`, `USER`)

### Módulo de Ejercicios
- Catálogo completo con búsqueda por nombre/descripción
- CRUD completo (visible solo para `ADMIN` y `COACH`)
- Tipos de ejercicio categorizados

### Módulo de Rutinas
- Listado con filtro por predefinidas / personalizadas
- Vista de detalle con ejercicios asignados (series, repeticiones, tiempo objetivo)
- Gestión de ejercicios por rutina (agregar, editar parámetros, eliminar)
- CRUD completo 

### Módulo de Eventos
- Listado de eventos con lugar, fecha y capacidad
- Búsqueda por nombre, descripción o lugar
- CRUD completo 
- Asociación con lugares del gimnasio

### Módulo de Progreso
- Registro de sesiones de entrenamiento por rutina
- Métricas: repeticiones, tiempo real, esfuerzo percibido (1–10) y notas
- Dashboard de estadísticas agregadas (total sesiones, esfuerzo promedio, tiempo total)
- Historial personal paginado

### Módulo de Mensajería
- Chat en tiempo real mediante WebSocket (STOMP sobre SockJS)
- Lista de conversaciones activas e historial de mensajes
- Directorio de contactos (otros usuarios registrados)
- Notificaciones automáticas al recibir mensajes

### Módulo de Notificaciones
- Bell de notificaciones con contador de no leídas
- Marcar como leída individual o todas
- Polling automático cada 30 segundos
- Notificaciones generadas por el sistema (mensajes, nuevas rutinas, sesiones)

### Panel de Administración (ADMIN)
- Gestión completa de usuarios: ver, editar roles, eliminar
- Asignación de roles con checkboxes

---

## Requisitos Previos

Asegúrate de tener instalado:

| Herramienta | Versión mínima | Verificar |
|-------------|---------------|-----------|
| **Java JDK** | 21 | `java -version` |
| **Maven** | 3.9+ | `mvn -version` |
| **Node.js** | 20+ | `node -version` |
| **npm** | 10+ | `npm -version` |

> El proyecto incluye Maven Wrapper (`mvnw`), por lo que Maven no es estrictamente necesario si usas `./mvnw`.

---

## Instalación y Ejecución

### Clonar el repositorio

```bash
git clone https://github.com/Computacion-2/proyecto-final-front-2string.git
cd https://github.com/Computacion-2/proyecto-final-front-2string.git
```

---

### Ejecutar el Backend

#### Opción A — Maven Wrapper (recomendado)

```bash
cd backend
./mvnw clean spring-boot:run
```

> En Windows usa `mvnw.cmd clean spring-boot:run`

#### Opción B — Maven instalado globalmente

```bash
cd backend
mvn clean spring-boot:run
```

#### Verificar que el servidor está corriendo

```
http://localhost:8080
```

La aplicación iniciará en el puerto **8080**. La base de datos H2 se crea en memoria al arrancar y se destruye al detener el servidor.

---

### Ejecutar el Frontend

```bash
cd frontend/Gestor-De-Actividad-Fisica

# Instalar dependencias (solo la primera vez)
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

#### Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción (TypeScript + Vite) |
| `npm run lint` | Análisis estático con ESLint |
| `npm run preview` | Previsualización del build de producción |

---

## Credenciales de Prueba

| Usuario | Email | Contraseña | Rol |
|---------|-------|------------|-----|
| Administrador | `admin@icesi.edu.co` | `admin123` | ADMIN |
| Estudiante Demo | `user@icesi.edu.co` | `user123` | USER |
| Entrenador Demo | `coach@icesi.edu.co` | `coach123` | COACH |

> Estas credenciales se crean automáticamente al iniciar el backend mediante `DataInitializer.java`.

---

## Endpoints REST

La documentación interactiva completa está disponible en:

```
http://localhost:8080/swagger-ui/index.html
```

### Resumen de endpoints principales

#### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Obtener token JWT |
| `POST` | `/api/auth/register` | Registrar nuevo usuario |

#### Usuarios
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/users` | Listar todos los usuarios |
| `GET` | `/api/users/{id}` | Obtener usuario por ID |
| `POST` | `/api/users` | Crear usuario |
| `PUT` | `/api/users/{id}` | Actualizar usuario |
| `DELETE` | `/api/users/{id}` | Eliminar usuario |

#### Ejercicios
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/ejercicios` | Listar ejercicios |
| `GET` | `/api/ejercicios/{id}` | Obtener ejercicio |
| `GET` | `/api/ejercicios/tipos` | Listar tipos de ejercicio |
| `POST` | `/api/ejercicios` | Crear ejercicio |
| `PUT` | `/api/ejercicios/{id}` | Actualizar ejercicio |
| `DELETE` | `/api/ejercicios/{id}` | Eliminar ejercicio |

#### Rutinas
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/rutinas` | Listar rutinas |
| `GET` | `/api/rutinas/{id}` | Obtener rutina con ejercicios |
| `POST` | `/api/rutinas` | Crear rutina |
| `PUT` | `/api/rutinas/{id}` | Actualizar rutina |
| `DELETE` | `/api/rutinas/{id}` | Eliminar rutina |
| `POST` | `/api/rutinas/{id}/ejercicios` | Agregar ejercicio a rutina |
| `PUT` | `/api/rutinas/{id}/ejercicios/{exerciseId}` | Actualizar parámetros del ejercicio |
| `DELETE` | `/api/rutinas/{id}/ejercicios/{exerciseId}` | Quitar ejercicio de rutina |

#### Eventos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/eventos` | Listar eventos |
| `POST` | `/api/eventos` | Crear evento |
| `PUT` | `/api/eventos/{id}` | Actualizar evento |
| `DELETE` | `/api/eventos/{id}` | Eliminar evento |

#### Progreso
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/progress` | Listar registros (filtrable por `userId`, `routineId`) |
| `POST` | `/api/progress` | Crear registro de sesión |
| `PUT` | `/api/progress/{id}` | Actualizar registro |
| `DELETE` | `/api/progress/{id}` | Eliminar registro |

#### Mensajería
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/messages/inbox` | Bandeja de entrada |
| `GET` | `/api/messages/sent` | Mensajes enviados |
| `GET` | `/api/messages/conversation/{userId}` | Conversación con usuario |
| `POST` | `/api/messages` | Enviar mensaje |
| `DELETE` | `/api/messages/{id}` | Eliminar mensaje |

#### Notificaciones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/notifications` | Todas las notificaciones |
| `GET` | `/api/notifications/unread` | Notificaciones no leídas |
| `PATCH` | `/api/notifications/{id}/read` | Marcar como leída |
| `PATCH` | `/api/notifications/read-all` | Marcar todas como leídas |

#### Roles y Permisos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/roles` | Listar roles |
| `POST` | `/api/roles` | Crear rol |
| `PUT` | `/api/roles/{id}` | Actualizar rol |
| `DELETE` | `/api/roles/{id}` | Eliminar rol |
| `GET` | `/api/permissions` | Listar permisos |
| `POST` | `/api/permissions` | Crear permiso |

---

## Base de Datos

El proyecto usa **H2 en memoria**, lo que significa que los datos **se reinician con cada arranque** del servidor.

### Configuración (`application.properties`)

```properties
spring.datasource.url=jdbc:h2:mem:bienestar;DB_CLOSE_DELAY=-1
spring.datasource.username=admin
spring.datasource.password=admin
spring.jpa.hibernate.ddl-auto=create-drop
```

### Consola H2 (desarrollo)

```
http://localhost:8080/h2-console
```

| Campo | Valor |
|-------|-------|
| JDBC URL | `jdbc:h2:mem:bienestar` |
| Usuario | `admin` |
| Contraseña | `admin` |

### Datos iniciales (`data.sql`)

Al arrancar se insertan automáticamente:
- Tipos de ejercicio (Cardio, Fuerza, Flexibilidad, HIIT, Yoga, etc.)
- Lugares del gimnasio (Cancha Principal, Piscina Olímpica, Gimnasio Central, etc.)
- Rutinas de ejemplo predefinidas

---

## Autenticación y Seguridad

### Flujo de autenticación

```
1. POST /api/auth/login  →  {token: "eyJ..."}
2. Frontend guarda el token en Redux (persistido en localStorage)
3. Cada petición incluye el header: Authorization: Bearer <token>
4. JwtFilter valida el token y carga el contexto de seguridad
```

### Configuración del token JWT

| Parámetro | Valor por defecto |
|-----------|-------------------|
| Clave secreta | `universidadicesiuniversidadicesiuniversidadicesi` |
| Expiración | 30 minutos |
| Algoritmo | HMAC-SHA256 |

> En producción, cambia la clave secreta mediante variables de entorno.

### Cadenas de seguridad (Spring Security)

El proyecto define **3 cadenas** de seguridad ordenadas por prioridad:

1. **H2 Console** (`/h2-console/**`) — acceso público para desarrollo
2. **API REST** (`/api/**`) — stateless con JWT, CORS habilitado para `localhost:5173`
3. **MVC / Thymeleaf** — formulario de login/registro, protección por roles

### WebSocket

La conexión WebSocket se establece en `/ws` usando SockJS como fallback. Los mensajes se publican en tópicos del formato `/topic/messages/{userId}` para entrega en tiempo real.

---

##  Pruebas

### Ejecutar pruebas unitarias

```bash
cd backend
./mvnw clean test
```

### Ejecutar pruebas con reporte de cobertura

```bash
cd backend
./mvnw clean verify
```

El reporte de cobertura JaCoCo se genera en:

```
backend/target/site/jacoco/index.html
```

### Cobertura requerida

JaCoCo está configurado para exigir un **mínimo del 80%** de cobertura de líneas y ramas en los servicios principales:

| Servicio | Cobertura mínima |
|----------|-----------------|
| `UserServiceImpl` | 80% líneas / 80% ramas |
| `RoleServiceImpl` | 80% líneas / 80% ramas |
| `PermissionServiceImpl` | 80% líneas / 80% ramas |

### Casos de prueba implementados

#### `UserServiceImplTest`
- `findAll` retorna lista de usuarios
- `findById` existente / no existente
- `save` con roles válidos
- `update` con roles y sin roles
- `delete` existente / no existente
- `findByEmail` retorna usuario

#### `RoleServiceImplTest`
- `findAll` retorna roles
- `save` con permisos / sin permisos (excepción)
- `save` con permiso no existente (excepción)
- `update` con permisos / nombre solo / sin roles (excepción)
- `delete` existente / no existente
- `findByName` retorna rol

#### `PermissionServiceImplTest`
- `findAll` / `findById` / `save`
- `update` exitoso / no encontrado
- `delete` exitoso / no encontrado
- `findByName`

#### `TestMVC` — Pruebas de controladores MVC
- `GET /admin/users` → vista y modelo correctos
- `GET /admin/users/new` → formulario con roles
- `POST /admin/users/save` → redirección
- `GET /admin/users/edit/{id}` → formulario / redirección si no existe
- `POST /admin/users/update/{id}` → actualización y redirección
- `GET /admin/users/delete/{id}` → eliminación y redirección

### Lint del frontend

```bash
cd frontend/Gestor-De-Actividad-Fisica
npm run lint
```

### Git Hooks (Husky)

El proyecto incluye hooks automáticos:

| Hook | Acción |
|------|--------|
| `pre-commit` | Ejecuta `npm run lint` |
| `pre-push` | Ejecuta `npm run build` |

---

## Estructura del Proyecto

```
backend/src/main/java/com/icesi/tallerJPA/
│
├── api/
│   ├── dto/                  # DTOs de entrada/salida (UserDTO, ExerciseDTO, etc.)
│   └── mappers/              # Interfaces MapStruct para conversión entidad↔DTO
│
├── config/
│   ├── DataInitializer.java  # Carga datos de ejemplo al arrancar
│   ├── SwaggerConfig.java    # Configuración OpenAPI
│   └── WebSocketConfig.java  # Configuración STOMP/SockJS
│
├── controller/
│   ├── rest/                 # Controladores REST (/api/**)
│   └── *.java                # Controladores MVC Thymeleaf
│
├── entity/                   # Entidades JPA (User, Role, Exercise, Routine, etc.)
│   └── keys/                 # Claves compuestas (@Embeddable)
│
├── exception/                # Excepciones personalizadas + handler global
│
├── repository/               # Interfaces JpaRepository
│
├── security/
│   ├── AppUser.java          # Implementación UserDetails
│   ├── JwtService.java       # Generación/validación de tokens
│   ├── WebSecurityConfig.java # Cadenas de seguridad
│   └── filters/JwtFilter.java # Filtro de autenticación por token
│
└── service/
    ├── *.java                # Interfaces de servicio
    └── impl/                 # Implementaciones (lógica de negocio)

frontend/src/
│
├── components/     # EventCard, ExerciseCard, Navbar, NotificationBell, etc.
├── context/        # Redux slices: auth, exercises, routines, events, messages, etc.
├── hooks/          # useExercises (TanStack Query)
├── router/         # AppRouter con rutas anidadas y ProtectedRoute
├── services/
│   ├── api.ts          # Instancia Axios con interceptors JWT
│   ├── authService.ts  # Login, logout, registro
│   ├── dataService.ts  # CRUD para todos los módulos
│   └── websocketService.ts  # Conexión STOMP
├── types/          # Interfaces TypeScript (Exercise, Routine, User, etc.)
├── views/          # Páginas: Login, Register, HomeView, ExercisesView, etc.
└── wrappers/       # MainLayout, ProtectedRoute, DataStateWrapper
```

---

## Modelo de Datos

### Entidades principales

```
User ─── (M:N) ─── Role ─── (M:N) ─── Permission
 │
 ├── Routine ─── (1:N) ─── WorkoutRoutine ─── (N:1) ─── Exercise ─── (N:1) ─── ExerciseType
 │
 ├── Progress ─── (N:1) ─── Routine
 │
 ├── Message (sender/receiver → User)
 │
 ├── Notification
 │
 └── Assignation ─── (1:N) ─── Recommendation
          └── (coach → User, user → User)

Event ─── (N:1) ─── Place ─── (1:N) ─── PlaceSchedule
      └── (1:N) ─── EventUser ─── (N:1) ─── User
```

---


## Notas Adicionales

### CORS
El backend está configurado para aceptar peticiones únicamente desde `http://localhost:5173` (Vite dev server). Si despliegas el frontend en otro puerto, actualiza la configuración en `WebSecurityConfig.java`.

### Variables de entorno recomendadas para producción

```properties
app.security.secretkey=<clave-segura-de-al-menos-256-bits>
app.security.expirationMinutes=60
spring.datasource.url=jdbc:postgresql://...
spring.jpa.hibernate.ddl-auto=validate
```

### Acceso MVC (Thymeleaf)
Además de la API REST, el backend expone una interfaz web clásica con Thymeleaf:

| URL | Descripción |
|-----|-------------|
| `http://localhost:8080/` | Página de inicio |
| `http://localhost:8080/auth/login` | Formulario de login |
| `http://localhost:8080/auth/register` | Formulario de registro |
| `http://localhost:8080/admin/users` | Panel de usuarios (requiere ADMIN) |
| `http://localhost:8080/roles` | Gestión de roles |