// Datos de los productos de la categoría "Electrónicos"

const accesorios = [
    {
        id: "accesorio-001",
        name: "Pilas Tronic AA 2500mAh - 8 Unidades",
        price: 400,
        originalPrice: 500,
        image: "PilaTronic-1.jpg",
        gallery: [
            "PilaTronic-2.jpg", 
            "PilaTronic-3.jpg",
            "PilaTronic-4.jpg",
            "PilaTronic-5.jpg",
        ],
        badge: "Nuevo",
        rating: 5,
        reviews: 36,
        hasColors: false,
        colors: [],
        descriptionShort: "Pilas Tronic doble AA de alta capacidad, ideales para dispositivos de alto consumo energético.",
        
        descriptionLong: [
            "Su diseño compacto y elegante se adapta perfectamente a cualquier espacio de juego, manteniendo tus mandos organizados y accesibles. Compatible exclusivamente con mandos Xbox Series X|S, esta estación de carga es un accesorio esencial para cualquier gamer que busque comodidad y eficiencia.",    
        ],            
            
        technicalDetails: {
            "Compatibilidad": "Xbox Series X|S / One",
            "Voltaje": "5V",
            "Material": "ABS + Policarbonato",
            "Incluye": "2 baterías recargables + cable USB-C",
        },
        brand: "Tronic"
    },

    {
        id: "accesorio-002",
        name: "Soporte ergonómico para laptop ajustable",
        price: 320,
        originalPrice: 420,
        image: "Soporte-1.jpg",
        badge: "Oferta",
        rating: 4,
        reviews: 22,
        hasColors: false,
        colors: [],
        descriptionShort: "Soporte para laptop ajustable en altura y ángulo, fabricado en aluminio resistente.",
        descriptionLong: [
            "Mejora tu postura y comodidad con este soporte ergonómico para laptop, diseñado para elevar tu dispositivo a una altura óptima y reducir la tensión en el cuello y los hombros.",
            
            "Fabricado en aluminio resistente, este soporte ofrece una base sólida y estable para tu laptop, permitiendo una mejor ventilación y evitando el sobrecalentamiento durante largas sesiones de uso.",
        ]
    },
    {
        id: "accesorio-003",
        name: "Correa de cámara",
        price: 100,
        originalPrice: 120,
        image: "correa7.jpg",
        gallery: [
            "correa2.jpg",
            "correa3.jpg",
            "correa4.jpg",
            "correa5.jpg",
            "correa6.jpg",
            "correa7.jpg",
            "correa8.jpg",
        ],
        badge: "Popular",
        rating: 4.6,
        reviews: 58,
        hasColors: true,
        colors: ["#000000"],
        descriptionShort: "Correa para cámara ajustable en longitud, con acolchado para mayor comodidad.",
        descriptionLong: [
            "El sistema acolchado de neopreno elástico muy cómodo distribuye el peso uniformemente en tus hombros y espalda para uso durante todo el día. El patrón de diseño personalizado añade un estilo colorido y único para un toque extra.",
            
            "Las hebillas de liberación rápida y las correas de bucle reforzadas ajustables de 3/8 pulgadas proporcionan una fotografía rápida y fácil sobre la marcha. Ideal para largos períodos de senderismo, turismo o caminatas.",

            "Los bolsillos protectores de almacenamiento para tarjetas de memoria y las bolsas laterales te permiten almacenar tarjetas SD, baterías de repuesto, tapas de lentes, bolígrafos y más accesorios para tu equipo de cámara.",

            "Diseño de superficie antideslizante que se sujeta de forma segura alrededor del cuello y los hombros para que siempre estés listo para tomar tu próxima foto. Costuras reforzadas duraderas que se mantienen intactas y garantizan que puedas sostener cámaras de todos los tamaños",
        ],
        highlights: [
          {
            icon: "bi-toggles2",
            title: "Hebillas de liberación rápida",
            text: "Cómodas hebillas de liberación rápida. Construido pensando en tu comodidad."
          },
          {
            icon: "bi-tools",
            title: "Conexión segura",
            text: "Con dos bucles de conexión de 3/8 pulgadas, es más fácil que nunca conectar tu cámara."
          },
          {
            icon: "bi-tablet",
            title: "Almacena tus accesorios",
            text: "Cada bolsillo tiene un diseño de neopreno flexible que se expande para adaptarse a baterías de repuesto."
          },
          {
            icon: "bi-stars",
            title: "Estilo elegante y único",
            text: "Un cómodo diseño negro complementa la cámara y el equipo de cualquier fotógrafo, dándote un diseño único que otros fotógrafos."
          },
        ],
        technicalGroups: [
          {
            title: "Detalles del producto",
            specs: {
              "Dimensión del producto": "9,25 x 6,5 x 2,24 pulgadas",
              "Fabricante ": "USA Gear",
              "Color": "Negro",
            }
          },
          {
            title: "Sobre el artículo",
            specs: {
              "Uso para": "Manos libre",
              "Aspecto": "Consturas reforzadas",
              "Comodidad": "Distribución uniforme del peso",
            }
          }
        ],
    },
  
];
