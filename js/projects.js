const projectsData = [
    // =========================================
    //               DESARROLLO WEB
    // =========================================
    {
        id: 1,
        title: "LifeSync (Finper) Web",
        category: "web",
        images: ["img/lifesync-web.png"],
        description: "Plataforma integral de gestión financiera personal. Permite a los usuarios registrar ingresos, egresos y visualizar métricas de ahorro en tiempo real.",
        impact: "Facilita la toma de decisiones financieras mediante visualización de datos. Implementa seguridad robusta y escalabilidad.",
        technologies: ["React", "Laravel", "PostgreSQL", "Google OAuth"],
        features: ["Autenticación segura con Google", "Dashboard interactivo de gastos", "API RESTful con Laravel", "Reportes mensuales automáticos"],
        client: "Proyecto Personal",
        date: "2025-12-01",
        status: "En Desarrollo",
        rating: 5, // SE MANTIENE: Es un sistema completo Full-Stack. Merece el 5.
        githubUrl: "https://github.com/JaiRB19/finperfront",
        liveUrl: "https://lifesync.com.mx/"
    },
    {
        id: 2,
        title: "Supplement Solutions Landing",
        category: "web",
        images: ["img/supplement-landing.png"],
        description: "Página de aterrizaje (Landing Page) estratégica diseñada para maximizar la conversión en la venta de suplementos deportivos.",
        impact: "Diseño optimizado para reducir la tasa de rebote y guiar al usuario hacia la compra mediante una narrativa visual efectiva.",
        technologies: ["HTML5", "CSS3 (Sass)", "JavaScript", "AOS Animations"],
        features: ["Diseño Responsive First", "Call-to-Actions (CTA) estratégicos", "Optimización de carga (Lighthouse 95+)", "Integración de formulario de contacto"],
        client: "Supplement Solutions",
        date: "2025-08-10",
        status: "Completado",
        rating: 3, // BAJADO A 3: Es una landing page estática. Cumple, pero no tiene lógica compleja.
        githubUrl: "",
        liveUrl: ""
    },
    {
        id: 3,
        title: "Liquid Glass Portfolio",
        category: "web",
        images: ["img/portfolio.png"],
        description: "Plantilla de portafolio profesional diseñada bajo la tendencia de Glassmorphism, enfocada en UI moderna y experiencia de usuario fluida.",
        impact: "Provee una identidad visual única y diferenciada para desarrolladores, con alto rendimiento en carga.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
        features: ["Diseño responsivo avanzado", "Animaciones CSS fluidas", "Filtrado dinámico de proyectos", "Modo oscuro/glass integrado"],
        client: "Open Source",
        date: "2026-01-20",
        status: "Publicado",
        rating: 4, // BAJADO A 4: Excelente diseño, pero al final es frontend puro sin backend.
        githubUrl: "https://github.com/JaiRB19/AntigravityPortafolioTemplate",
        liveUrl: "https://antigravity-glass.vercel.app/"
    },
    {
        id: 4,
        title: "BLOUND 360 Corporate",
        category: "web",
        images: ["img/blound.png"],
        description: "Sitio web corporativo para agencia, enfocado en la presentación de servicios y captación de clientes.",
        impact: "Mejora de la presencia digital de la marca y optimización para motores de búsqueda (SEO).",
        technologies: ["WordPress", "PHP", "CSS personalizado"],
        features: ["Diseño corporativo a medida", "Formularios de contacto dinámicos", "Optimización de velocidad", "Integración con CRM"],
        client: "BLOUND 360",
        date: "2025-08-15",
        status: "Completado",
        rating: 3, // BAJADO A 3: WordPress es estándar. Buen trabajo, pero técnicamente menos exigente.
        githubUrl: "",
        liveUrl: ""
    },
    {
        id: 16,
        title: "F1 Telemetry Portfolio",
        category: "web",
        images: ["img/f1-portfolio.png"],
        description: "Portafolio experimental con temática de transmisión de Formula 1. Utiliza tipografía deportiva y animaciones de alta velocidad.",
        impact: "Demostración de creatividad en UI temática y adaptación de estilos no convencionales a estructuras web funcionales.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
        features: ["Estética de Telemetría F1", "Animaciones de entrada rápidas", "Diseño de alto contraste", "Despliegue continuo"],
        client: "Open Source",
        date: "2025-11-20",
        status: "Publicado",
        rating: 4, // BAJADO A 4: Muy creativo y nicho, pero similar al otro portafolio, es frontend visual.
        githubUrl: "https://github.com/JaiRB19/Portafolio-F1",
        liveUrl: "https://f1portafolio.vercel.app/"
    },
    {
        id: 17,
        title: "React CRUD Manager",
        category: "web",
        images: ["img/react-crud.png"],
        description: "Sistema de gestión de usuarios desarrollado con el stack moderno de React + Vite. Implementa operaciones CRUD completas.",
        impact: "Ejemplo limpio y eficiente de manejo de estado y consumo de APIs en aplicaciones SPA (Single Page Applications).",
        technologies: ["React", "Vite", "Tailwind CSS", "Rest API"],
        features: ["Operaciones Create/Read/Update/Delete", "Validación de formularios", "Feedback visual al usuario", "Arquitectura de componentes"],
        client: "Práctica Técnica",
        date: "2025-10-05",
        status: "Inactivo",
        rating: 3, // SE MANTIENE EN 3: Es un proyecto de práctica fundamental, sólido pero básico.
        githubUrl: "https://github.com/JaiRB19/Front_EndReact",
        liveUrl: "https://frontendreact-tau.vercel.app/"
    },

    // =========================================
    //            DESARROLLO MÓVIL
    // =========================================
    {
        id: 5,
        title: "LifeSync Mobile App",
        category: "mobile",
        images: ["img/lifesync-app.png"],
        description: "Versión nativa de la suite financiera LifeSync. Desarrollada durante residencia profesional para llevar el control de gastos al bolsillo del usuario.",
        impact: "Proyecto clave de Residencia Profesional (4 meses). Logró sincronización en tiempo real con la base de datos web.",
        technologies: ["React Native", "Expo", "Axios", "Laravel API"],
        features: ["Interfaz nativa fluida", "Sincronización en la nube", "Modo offline parcial", "Notificaciones push de vencimientos"],
        client: "Residencia Profesional",
        date: "2026-01-10",
        status: "En Desarrollo",
        rating: 5, // SE MANTIENE: Integración nativa + API + Lógica de negocio real = 5.
        githubUrl: "https://github.com/JaiRB19/LifeSyncAppMobile",
        liveUrl: ""
    },
    {
        id: 6,
        title: "TMDB Streaming App",
        category: "mobile",
        images: ["assets/img/movie-app.jpg"],
        description: "Aplicación de consulta de películas y series que consume la API de The Movie Database (TMDB).",
        impact: "Demostración de consumo de APIs complejas y manejo de estados asíncronos en móviles.",
        technologies: ["React Native", "TMDB API", "Redux"],
        features: ["Búsqueda en tiempo real", "Fichas técnicas detalladas", "Listas de favoritos", "Diseño adaptativo"],
        client: "Proyecto Personal",
        date: "2025-12-20",
        status: "Completado",
        rating: 4, // SE MANTIENE: Consumo de API robusto, buen estándar de industria.
        githubUrl: "https://github.com/JaiRB19/StreamingApp",
        liveUrl: ""
    },
    {
        id: 11,
        title: "GalleryGaming App",
        category: "mobile",
        images: ["assets/img/gallery-app.jpg"],
        description: "Aplicación móvil inmersiva diseñada para organizar y visualizar capturas de pantalla y clips de videojuegos de alta resolución.",
        impact: "Resolvió problemas de rendimiento en la carga de grandes librerías de imágenes mediante renderizado condicional.",
        technologies: ["React Native", "Expo MediaLibrary", "AsyncStorage", "Reanimated"],
        features: ["Sistema de grid optimizado", "Gestión de permisos de almacenamiento", "Modo oscuro automático", "Transiciones fluidas"],
        client: "Proyecto Personal",
        date: "2026-01-15",
        status: "Completado",
        rating: 4, // SE MANTIENE: Manejar archivos locales y permisos es un buen reto técnico.
        githubUrl: "https://github.com/JaiRB19/GameGalleryApp",
        liveUrl: ""
    },

    // =========================================
    //               VIDEOJUEGOS
    // =========================================
    {
        id: 7,
        title: "Pengui Mania 3D",
        category: "games",
        images: ["img/pengui-3d.png"],
        description: "Juego de plataformas en 3D con mecánicas de salto y recolección, desarrollado íntegramente en Unity.",
        impact: "Implementación exitosa de físicas 3D y controladores de personajes complejos.",
        technologies: ["Unity", "C#", "Blender"],
        features: ["Niveles diseñados manualmente", "Sistema de puntuación", "Físicas de hielo/deslizamiento", "Audio espacial"],
        client: "Personal",
        date: "2025-04-10",
        status: "Completado",
        rating: 4, // BAJADO A 4: Es un buen juego, pero el Shooter tiene mecánicas más avanzadas.
        githubUrl: "",
        liveUrl: ""
    },
    {
        id: 12,
        title: "Pengui Mania: Shooter",
        category: "games",
        images: ["img/pengui-shooter.png"],
        description: "Spin-off lleno de acción del universo Pengui Mania. Integra mecánicas de Third Person Shooter (TPS) enfrentando oleadas de enemigos.",
        impact: "Implementación de patrones de diseño (Object Pooling) para optimizar la memoria durante la generación masiva de proyectiles y enemigos.",
        technologies: ["Unity 3D", "C#", "NavMesh AI", "Particle Systems"],
        features: ["Sistema de apuntado TPS", "IA de enemigos persecutores", "Gestión de oleadas", "Efectos visuales de combate"],
        client: "Proyecto Personal",
        date: "2025-06-20",
        status: "Completado",
        rating: 5, // SE MANTIENE: IA, Object Pooling, TPS... esto tiene más ingeniería detrás.
        githubUrl: "",
        liveUrl: "https://jaiortiz.itch.io/pinguin-mania-shooter-edition"
    },
    {
        id: 13,
        title: "Jungle Rescue 2D",
        category: "games",
        images: ["img/jungle-rescue.png"],
        description: "Aventura clásica de plataformas en 2D donde el jugador debe sortear obstáculos y resolver puzles ambientales.",
        impact: "Desarrollo de un controlador de personaje 2D fluido (raycasting) y sistema de animación por estados.",
        technologies: ["Unity 2D", "C#", "Tilemaps", "Sprite Animation"],
        features: ["Niveles con parallax scrolling", "Coleccionables ocultos", "Físicas ajustadas para precisión", "Sistema de vidas y checkpoints"],
        client: "Proyecto Personal",
        date: "2025-03-15",
        status: "Completado",
        rating: 3, // BAJADO A 3: Es el "Hola Mundo" de Unity. Funcional, pero básico.
        githubUrl: "",
        liveUrl: "https://jaiortiz.itch.io/jungle-rescue-exe"
    },
    {
        id: 8,
        title: "UE5 Time Challenge",
        category: "games",
        images: ["assets/img/ue5-demo.jpg"],
        description: "Experiencia interactiva en 3D desarrollada en Unreal Engine 5. El jugador debe completar objetivos de recolección bajo presión de tiempo en un entorno dinámico.",
        impact: "Exploración técnica de las capacidades de UE5, implementando lógica de juego mediante Blueprints y sistemas de IA básica.",
        technologies: ["Unreal Engine 5", "Blueprints", "AI Navigation", "Lumen"],
        features: ["Sistema de Temporizador (Game Loop)", "Lógica de recolección y puntuación", "NPCs con IA de patrullaje (NavMesh)", "Iluminación dinámica"],
        client: "Proyecto Personal",
        date: "2025-11-24",
        status: "Prototipo",
        rating: 3, // BAJADO A 3: Es un prototipo/demo técnica, no un juego pulido completo.
        githubUrl: "",
        liveUrl: ""
    },

    // =========================================
    //            MODS & DISEÑO
    // =========================================
    {
        id: 9,
        title: "Trail 144Hz Fix Mod",
        category: "mods",
        images: ["img/trail-mod.png"],
        description: "Modificación inyectada (DLL) para Geometry Dash que corrige el bug visual del efecto de estela (trail) en monitores de alta frecuencia.",
        impact: "Solución de ingeniería inversa para desacoplar la lógica de renderizado del trail de los FPS, logrando suavidad visual en 144Hz+.",
        technologies: ["C++", "MinHook", "Cocos2d-x", "Reverse Engineering"],
        features: ["Hooking de funciones gráficas", "Interpolación de frames", "Corrección de 'Trail Cutting'", "Optimización de memoria"],
        client: "Open Source",
        date: "2025-10-11",
        status: "Publicado",
        rating: 5, // SE MANTIENE: Ingeniería inversa y C++ puro es difícil. Merecidísimo.
        githubUrl: "https://github.com/JaiRB19/Trail-144hz-Effect",
        liveUrl: ""
    },
    {
        id: 14,
        title: "Dynamic RGB Icons Mod",
        category: "mods",
        images: ["img/rgb-mod.png"],
        description: "Modificación gráfica que inyecta un ciclo de color RGB (Rainbow Effect) en tiempo real sobre los sprites del jugador.",
        impact: "Implementación de hooks en el 'Update Loop' del motor gráfico para alterar propiedades de color sin degradar el rendimiento (FPS).",
        technologies: ["C++", "MinHook", "Cocos2d-x", "Color Math"],
        features: ["Ciclo cromático sincronizado", "Control de velocidad del efecto", "Aplicación universal a vehículos", "Optimización de renderizado"],
        client: "Open Source",
        date: "2025-11-15",
        status: "Publicado",
        rating: 4, // BAJADO A 4: Excelente, pero el "Trail Fix" es técnicamente más complejo por resolver un bug.
        githubUrl: "https://github.com/JaiRB19/rgbiconsmod",
        liveUrl: ""
    },
    {
        id: 15,
        title: "UI Stat Manipulator (Fake Rank)",
        category: "mods",
        images: ["img/fakerank-mod.png"],
        description: "Herramienta de modificación de interfaz (UI) que permite alterar visualmente las estadísticas y rangos del perfil de usuario localmente.",
        impact: "Demostración práctica de manipulación de memoria y punteros para sobrescribir datos visuales en tiempo de ejecución.",
        technologies: ["C++", "MinHook", "Memory Injection", "UI Hooking"],
        features: ["Sobrescritura de etiquetas de texto", "Validación client-side", "Interfaz de configuración integrada", "Sin riesgo de ban (Visual Only)"],
        client: "Open Source",
        date: "2025-12-05",
        status: "Publicado",
        rating: 4, // SE MANTIENE: Manipulación de memoria es un skill fuerte.
        githubUrl: "https://github.com/JaiRB19/fakerankmod",
        liveUrl: ""
    },
    {
        id: 10,
        title: "IM Fernando Official Pack",
        category: "mods",
        images: ["img/imfernando-pack.png"],
        description: "Texture Pack oficial desarrollado para el jugador de Geometry Dash 'IM Fernando'. Rediseño completo de la interfaz para alinearla con su marca personal.",
        impact: "Mejora de la claridad visual (UX) para gameplay competitivo y consolidación de la identidad gráfica del creador de contenido.",
        technologies: ["Adobe Photoshop", "Paint.net", "Plist Configuration"],
        features: ["Interfaz minimalista competitiva", "Iconos exclusivos de marca", "Optimización de FPS (Low Detail)", "Soporte para GD 2.2"],
        client: "IM Fernando",
        date: "2021-03-28",
        status: "Publicado",
        rating: 4, // BAJADO A 4: Gran impacto de cliente, pero técnicamente es diseño gráfico, no programación compleja.
        githubUrl: "",
        liveUrl: "https://www.youtube.com/watch?v=QftFbImUmf0&t=236s"
    }
];