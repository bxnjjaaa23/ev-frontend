JBG Market – Frontend

Frontend de la aplicación JBG Market, desarrollada en React, como parte del proyecto semestral de la asignatura Desarrollo Fullstack II.
La aplicación permite a los usuarios registrarse, iniciar sesión, visualizar productos, realizar compras y acceder a funcionalidades según su rol (Administrador, Vendedor o Cliente).

El frontend consume una API REST desplegada en AWS EC2, asegurando un funcionamiento 100% en la nube.

Tecnologías Utilizadas

React (Create React App)

JavaScript (ES6+)

Context API para manejo de estado global

Arquitectura Atomic Design para componentes reutilizables

CSS y Media Queries para diseño responsivo

Postman para pruebas de integración con la API

Jest / React Testing Library para pruebas unitarias

Arquitectura y Despliegue

Frontend: React

Backend: Node.js / Express (API REST)

Base de Datos: PostgreSQL

Infraestructura: AWS EC2

IP Pública Estática (Elastic IP): 3.213.231.73

El frontend consume la API REST desplegada en la nube, no utiliza localhost en producción.

Scripts Disponibles

En el directorio del proyecto puedes ejecutar:

npm start

Ejecuta la aplicación en modo desarrollo.
Por defecto se abre en:
http://localhost:3000

npm test

Ejecuta las pruebas unitarias utilizando Jest y React Testing Library.
Incluye pruebas de:

Formularios (Login)

Navbar y roles

Carrito de compras

Contextos globales

Tema claro / oscuro

npm run build

Genera la versión de producción del frontend en la carpeta build/, optimizada y lista para ser desplegada en un entorno cloud.

Seguridad

Autenticación mediante JWT

Acceso a funcionalidades según rol del usuario

Rutas protegidas consumiendo la API de forma segura

Testing

El proyecto incluye pruebas unitarias enfocadas en:

Componentes críticos de la interfaz

Flujo de login

Visualización del carrito

Acceso a panel administrativo

Manejo de estado global con Context API
