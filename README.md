# 🛍️ Vue Product Showcase

Aplicación SPA (Single Page Application) desarrollada como proyecto final del Módulo 7. Funciona como un catálogo interactivo de productos que consume datos externos, gestiona estado global y permite filtrado por categorías.

## 🚀 Características Técnicas
* **Vue 3:** Framework principal con Composition/Options API.
* **Vuex:** Para la gestión centralizada del estado (productos, filtros y tema).
* **Axios:** Para el consumo de la API externa (FakeStoreAPI).
* **Jest:** Para pruebas unitarias de componentes.
* **Diseño Responsivo:** CSS moderno con soporte para **Tema Oscuro/Claro**.

## 🛠️ Instalación y Configuración

1.  **Clonar el repositorio o descargar:**
    ```bash
    git clone <tu-repo-url>
    cd vue-product-showcase
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
    *(Nota: Si hay conflictos de versiones, usar `npm install --legacy-peer-deps`)*

3.  **Compilar y servir en caliente (Desarrollo):**
    ```bash
    npm run serve
    ```

4.  **Ejecutar pruebas unitarias:**
    ```bash
    npm run test:unit
    ```

## 🧠 Justificación de Decisiones Técnicas

### Gestión de Estado (Vuex)
Se implementó Vuex para centralizar la data de la API. Esto permite que el filtro de categorías y el cambio de tema (Dark Mode) estén disponibles globalmente sin tener que pasar "props" entre múltiples niveles de componentes (Prop Drilling), facilitando la escalabilidad.

### Consumo de API
Se utilizó **Axios** por su sencillez para manejar promesas y configurar interceptores si fuera necesario en el futuro. Los productos se cargan al montar la aplicación y se almacenan en el Store para evitar llamadas innecesarias a la red.

### Calidad (Testing)
Se incluyeron pruebas unitarias con **Jest** para validar la integridad de los componentes visuales (`ProductCard`), asegurando que la información crítica (precio, nombre) se renderice correctamente antes de llegar al usuario.