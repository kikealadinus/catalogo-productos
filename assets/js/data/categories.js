const categories = {    
    bestSellers: [
        {
            id: "accesorios-001", // ← ID único
            name: "Correa para cámara, con patrón de neopreno negro",
            price: 90,
            originalPrice: 120,
            category: "Accesorios",
            categorySlug: "accesorios", // ← Tiene slug
            image: "correa8.jpg",
            badge: "Limitado",
            rating: 4,
            reviews: 24,
            hasColors: true,
            colors: ['#000000FF']
        },

        {
            id: "cargadores-001", // ← ID único
            name: "Cable de carga rápida 3 en 1, tipo C de 100 W Pantalla digital LED",
            price: 250.00,
            category: "Cargadores",
            categorySlug: "cargadores", // ← Agregar slug
            image: "cable.jpg",
            badge: "Nuevo",
            rating: 4,
            reviews: 19,
            hasColors: true,
            colors: ['#000000FF']
        },

        {
            id: "deportes-001", // ← ID único
            name: "Dardos con punta de acero Fat Cat Highlander, 23 gramos",
            price: 80.00,
            category: "Deportes",
            categorySlug: "deportes", // ← Tiene slug
            image: "dardos1.jpg",
            badge: "Nuevo",
            rating: 5,
            reviews: 36,
            hasColors: false
        },

        {
            id: "electronicos-001", // ← ID único
            name: "GameSir Estación de carga de controlador para Xbox One/Xbox Series X|S",
            price: 400.00,
            category: "Electronicos",
            categorySlug: "electronicos", // ← Tiene slug
            image: "cargadormandos7.jpg",
            badge: "Nuevo",
            rating: 5,
            reviews: 36,
            hasColors: false, // ← Agregar este campo
        },

        {
            id: "fisioterapias-001", // ← ID único
            name: "Protector contra salpicaduras de 1080° de rotación universal para grifo",
            price: 80.00,
            category: "Fisioterapia",
            categorySlug: "fisioterapias", // ← Tiene slug
            image: "compresor5.jpg",
            badge: "Nuevo",
            rating: 5,
            reviews: 36,
            hasColors: false,
            colors: ['#000000FF']
        },

        {
            id: "herramienta-001", // ← ID único
            name: "Juego de extractores de tornillos dañados",
            price: 100.00,
            category: "Herramientas",
            categorySlug: "herramientas", // ← Agregar slug
            image: "juegotornillos1.jpg",
            badge: "New",
            rating: 4,
            reviews: 28,
            hasColors: false,
            colors: ['#000000', '#3b82f6', '#ef4444']
        },

        {
            id: "hogar-001", // ← ID único
            name: "Juego de panadero de camembert VONSHEF con tabla de quesos",
            price: 150.00,
            category: "Hogar",
            categorySlug: "hogar", // ← Agregar slug
            image: "TablaChef-4.jpg",
            badge: "Oferta",
            rating: 5,
            reviews: 42,
            hasColors: false
        },

        {
            id: "moda-bellezas-001", // ← ID único
            name: "Masajeador manual de pies, herramienta de masaje portátil",
            price: 100.00,
            category: "Moda-Belleza",
            categorySlug: "moda-bellezas", // ← Agregar slug
            image: "MaseajadorPies-3.jpg",
            badge: "Nuevo",
            rating: 5,
            reviews: 31,
            hasColors: true,
            colors: ['#848181FF']
        },
    ]
};