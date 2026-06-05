# Backend Bienestar - Módulo MVC y Pruebas

## Integrantes

- Alejandro Rendón
- Manuela Marín

---
## Ejecución del proyecto

Para ejecutar la aplicación:

1. Ubicarse en la raíz del proyecto.
2. Ejecutar el siguiente comando: mvn clean spring-boot:run
3. La aplicación inicia en http://localhost:8080

Para ingresar al sistema como administrador:

Usuario: admin@icesi.edu.co
Contraseña: admin123

-hay mas credenciales en el archivo config/DataInializer.java

## Base de datos:
La aplicación utiliza una base de datos en memoria H2 con la siguiente configuración:
- Motor: H2 en memoria
- URL: jdbc:h2:mem:bienestar
- Usuario: admin
- Contraseña: admin

A la consola se accede con la url: http://localhost:8080/h2-console

## Inicialización:
- El esquema se genera automáticamente con Hibernate.
- Los datos iniciales se cargan desde data.sql al iniciar la aplicación.

## Pruebas de la aplicación:

- Pagina principal: http://localhost:8080/
- Login: http://localhost:8080/auth/login
- Registro: http://localhost:8080/auth/register

- Obtener todos los usuarios

    GET http://localhost:8080/users
- Obtener usuario por ID

    GET http://localhost:8080/admin/users
- Crear usuario

    POST http://localhost:8080/users
- Actualizar usuario

  http://localhost:8080/admin/users/edit/1
- Eliminar usuario

    DELETE http://localhost:8080/admin/users

## Documentación Swagger

La documentación de la API REST se encuentra disponible en:

- Swagger UI:

  http://localhost:8080/swagger-ui/index.html


## Endpoints REST principales

### Autenticación

- Login REST

  POST http://localhost:8080/api/auth/login


### Usuarios

- Obtener todos los usuarios

  GET http://localhost:8080/api/users

- Obtener usuario por ID

  GET http://localhost:8080/api/users/{id}

- Crear usuario

  POST http://localhost:8080/api/users

- Actualizar usuario

  PUT http://localhost:8080/api/users/{id}

- Eliminar usuario

  DELETE http://localhost:8080/api/users/{id}


### Roles 

- Obtener todos los roles

  GET http://localhost:8080/api/roles

- Obtener rol por ID

  GET http://localhost:8080/api/roles/{id}

- Crear rol

  POST http://localhost:8080/api/roles

- Actualizar rol

  PUT http://localhost:8080/api/roles/{id}

- Eliminar rol

  DELETE http://localhost:8080/api/roles/{id}


### Permisos 

- Obtener todos los permisos

  GET http://localhost:8080/api/permissions

- Obtener permiso por ID

  GET http://localhost:8080/api/permissions/{id}

- Crear permiso

  POST http://localhost:8080/api/permissions

- Actualizar permiso

  PUT http://localhost:8080/api/permissions/{id}

- Eliminar permiso

  DELETE http://localhost:8080/api/permissions/{id}


## DTOs y MapStruct

La aplicación utiliza DTOs (Data Transfer Objects) para separar las entidades de las respuestas REST.

Las conversiones entre entidades y DTOs se realizan utilizando la librería MapStruct.


## Pruebas unitarias y cobertura:
Se desarrollaron pruebas unitarias utilizando:

+ JUnit 5
+ Mockito

Se cubren los métodos principales de:

○ Iniciar sesión 
○ Registrar usuario 
○ Listar usuarios 
○ Crear roles 
○ Asociar permisos al rol 
○ Asociar roles a usuarios 
○ Eliminar roles 
○ Eliminar roles al usuario

Aplicados a los servicios de:

+ Usuarios
+ Roles
+ Permisos


  **Para ejecutar pruebas:**
- Usar el comando: mvn clean test


  **Para ejecutar pruebas con cobertura:**
- Usar el comando: mvn clean verify
