# Administración de usuarios · OsMaick Solutions
Aplicación web adaptable para consultar y gestionar usuarios, departamentos y cargos.

## Tecnologías
Angular 20, Angular Material, Laravel 12, PHP 8.2 o superior y SQL Server.

## Estructura
- admin-usuarios/ — interfaz Angular
- api-admin-usuarios/ — API Laravel

## Ejecutar
En api-admin-usuarios instala las dependencias con composer install, copia .env.example a .env y configura la base de datos. Ejecuta php artisan key:generate, php artisan migrate y php artisan serve.

En admin-usuarios ejecuta npm ci y npm start. La interfaz espera la API en http://localhost:8000/api.

## Comprobaciones
- Interfaz: npm run build y npm test -- --watch=false --browsers=ChromeHeadless
- API: php artisan test. Las pruebas incluidas usan SQLite en memoria.
- La conexión real a SQL Server requiere una instancia y los controladores PHP correspondientes.

## Diseño
La interfaz utiliza la paleta, tipografías y logo del portafolio. El listado y los formularios se adaptan a móviles.

## Demo para GitHub Pages

La carpeta docs/ contiene una demostración estática adaptable con datos ficticios. Permite buscar, filtrar, paginar, crear, editar y eliminar registros. Los cambios quedan en el navegador. Puede publicarse como sitio estático en GitHub Pages desde un flujo de publicación de Pages.

## Archivos originales

El ZIP, la presentación y la colección de Postman originales permanecen disponibles en el repositorio.
