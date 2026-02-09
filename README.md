# Portafolio Profesional - Jaiel Ortiz

Bienvenido al repositorio de mi portafolio personal. Este proyecto está diseñado con una estética moderna de "Liquid Glass" (Glassmorphism), destacando mis habilidades en desarrollo web, videojuegos y diseño.

## ✨ Características Principales

*   **Diseño Liquid Glass:** Interfaz moderna con efectos de desenfoque, transparencias y animaciones fluidas CSS.
*   **Carga Dinámica de Proyectos:** Toda la información de los proyectos se gestiona desde un único archivo (`js/projects.js`), facilitando la actualización y mantenimiento.
*   **Filtrado y Búsqueda en Tiempo Real:** En la página de `Proyectos.html`, puedes filtrar por categoría (Web, Móvil, Videojuegos, Mods) y buscar por nombre o descripción instantáneamente.
*   **Responsive Design:** Optimizado para funcionar perfectamente en dispositivos móviles, tablets y escritorio.
*   **Modal de Detalles:** Vista rápida de cada proyecto con carrusel de imágenes, descripción completa, tecnologías y enlaces a demos/repositorios.
*   **Formulario de Contacto:** Integración funcional con `mailto` para envío directo de correos desde el cliente del usuario.

## 🛠️ Tecnologías Utilizadas

*   **HTML5 Semántico:** Estructura limpia y accesible.
*   **CSS3 (Vanilla + Variables):** Estilos personalizados, animaciones keyframes y diseño responsivo sin depender excesivamente de frameworks pesados.
*   **Bootstrap 5:** Sistema de grillas (Grid), Modales y Carruseles para componentes robustos.
*   **JavaScript (ES6+):** Lógica de renderizado dinámico, filtrado de arrays y manipulación del DOM.
*   **Bootstrap Icons:** Iconografía vectorial ligera.

## 📂 Estructura del Proyecto

*   `index.html`: Página de aterrizaje (Landing Page) con presentación, resumen de proyectos destacados y formulario de contacto.
*   `Proyectos.html`: Galería completa con sistema de filtrado avanzado.
*   `js/`:
    *   `projects.js`: "Base de datos" local en formato JSON Array con toda la info de los proyectos.
    *   `home.js`: Lógica específica para la página de inicio (proyectos destacados).
*   `css/`: Estilos globales y específicos.
*   `img/` & `assets/`: Imágenes de los proyectos y recursos gráficos.

## 🚀 Cómo Usar / Personalizar

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/JaiRB19/Portafolio.git
    ```
2.  **Abrir el proyecto:** Simplemente abre `index.html` en tu navegador web favorito. No requiere servidor backend (es estático), aunque se recomienda usar "Live Server" en VS Code para desarrollo.
3.  **Agregar un Nuevo Proyecto:**
    *   Ve a `js/projects.js`.
    *   Agrega un nuevo objeto al array `projectsData` siguiendo la estructura existente (ID único, título, imágenes, etc.).
    *   ¡Listo! Se mostrará automáticamente en la galería y en los destacados (si es reciente).

## 📬 Contacto

Si te interesa mi trabajo o quieres colaborar, ¡contáctame!

*   **Email:** [jaielivan.oc04@gmail.com](mailto:jaielivan.oc04@gmail.com)
*   **GitHub:** [JaiRB19](https://github.com/JaiRB19)

---
© 2024 Jaiel Ortiz - Desarrollado con pasión y código limpio.
