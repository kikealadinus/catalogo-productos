// Datos de los productos de la categoría "Electrónicos"

const electronicos = [
  {
    id: "electronico-001",
    name: "GameSir Estación de carga de controlador Xbox Series X|S",
    price: 400,
    //originalPrice: 500,
    image: "CargadorMandos-7.jpg",
    gallery: [
      "CargadorMandos-1.jpg",
      "CargadorMandos-2.jpg",
      "CargadorMandos-3.jpg",
      "CargadorMandos-4.jpg",
      "CargadorMandos-5.jpg",
      "CargadorMandos-6.jpg",
    ],
    badge: "Nuevo",
    rating: 5,
    reviews: 36,
    hasColors: true,
    colors: ["#FFFFFFFF"],
    descriptionShort:
      "Estación de carga dual para mandos Xbox Series X|S con indicador LED y protección de carga, (Color: BLANCO).",

    descriptionLong: [
      "La estación de carga GameSir para mandos Xbox Series X|S ofrece una solución práctica y eficiente para mantener tus mandos siempre listos para jugar. Con capacidad para cargar dos mandos simultáneamente, esta estación es ideal para sesiones de juego en pareja o para tener un mando de repuesto siempre cargado.",

      "Equipada con indicadores LED, puedes ver fácilmente el estado de carga de cada mando. La estación también cuenta con protección contra sobrecargas y cortocircuitos, asegurando la seguridad de tus dispositivos durante la carga.",

      "Su diseño compacto y elegante se adapta perfectamente a cualquier espacio de juego, manteniendo tus mandos organizados y accesibles. Compatible exclusivamente con mandos Xbox Series X|S, esta estación de carga es un accesorio esencial para cualquier gamer que busque comodidad y eficiencia.",
    ],

    highlights: [
      {
        icon: "bi-battery-charging",
        title: "Carga Rápida",
        text: "Carga eficiente para mantener tus mandos siempre listos.",
      },
      {
        icon: "bi-shield-check",
        title: "Protección Segura",
        text: "Evita sobrecargas y garantiza la durabilidad de tus dispositivos.",
      },
      {
        icon: "bi-controller",
        title: "Diseño Ergonómico",
        text: "Diseño pensado para largas sesiones de juego sin fatiga.",
      },
      {
        icon: "bi-lightning-charge",
        title: "Energía Inteligente",
        text: "Optimiza la potencia y cuida tus mandos con carga automática.",
      },
    ],

    technicalGroups: [
      {
        title: "Audio Specifications",
        specs: {
          "Frequency Range": "15Hz - 25kHz",
          "Driver Diameter": "50mm Dynamic",
          Sensitivity: "98dB SPL",
          Impedance: "24 Ohm",
          THD: "< 0.5%",
        },
      },
      {
        title: "Power & Connectivity",
        specs: {
          "Battery Life": "40 horas",
          "Charging Port": "USB-C",
          Bluetooth: "5.3",
          Range: "10 metros",
        },
      },
    ],
    brand: "GameSir",
  },

  {
    id: "electronico-002",
    name: "Auriculares para Correr diseñados por Runar",
    price: 250,
    //originalPrice: 420,
    image: "audifonos.jpeg",
    gallery: [
      "audifonosrunar1.jpg",
      "audifonosrunar2.jpg",
      "audifonosrunar3.jpg",
      "audifonosrunar4.jpg",
      "audifonosrunar5.jpg",
      "audifonosrunar6.jpg",
    ],
    badge: "Nuevo",
    rating: 3.7,
    reviews: 40,
    hasColors: true,
    colors: ["#000000"],
    descriptionShort:
      "Auriculares para Correr diseñados por Runners: Auriculares inalámbricos con Banda para Cuello Bluetooth V5.0 para Ejercicio Deporte, Trotar, Gimnasio, Entrenamiento, maratón, (Color: NEGRO).",

    descriptionLong: [
      "RUNAR ha diseñado el RNR1 para inspirarte a rendir al máximo y permitirte alcanzar tu mejor marca personal.",

      "Auriculares resistentes al sudor y a la lluvia para todas las condiciones; Compatible con tarjetas de memoria TF y SD para que puedas ejecutar con o sin teléfono; El diseño de gancho para la oreja detrás del cuello se puede usar debajo o encima de las cintas para la cabeza.",

      "Ultraligeros y tan cómodos que olvidarás que los llevas puestos; Se pliega hasta alcanzar un tamaño de bolsillo portátil en un instante; Sin cables enredados; Sin cancelación de ruido, vigila tu entorno.",

      "RUNAR utiliza Bluetooth V5. En resumen, Bluetooth 5 significa una señal más fuerte, una conectividad más fluida y un alcance más largo mientras consume menos energía. Compatible con cualquier dispositivo Apple o Android."
    ],

    highlights: [
      {
        icon: "bi-person-walking",
        title: "Auriculares de Correr",
        text: "Diseñado para corredores, inspirado en tu mejor marca",
      },
      {
        icon: "bi-cloud-lightning-rain",
        title: "Diseño Resitente",
        text: "Resistentes a sudor, lluvia, todo tipo de condiciones.",
      },
      {
        icon: "bi-headphones",
        title: "Ligero y Comodo",
        text: "Tamaño de bolsillo portátil, sin cables enredados.",
      },
      {
        icon: "bi-bootstrap-reboot",
        title: "Tecnología Runar",
        text: "Conectividad más fluida, alcance largo, sonido envolvente.",
      },
    ],

    technicalGroups: [
      {
        title: "Detalles del Producto",
        specs: {
          "Versión": "Bluetooth 5.0",
          "Encendido": "2 seg para encender",
          Indicador: "LED intermitente rojo y azul",
          Tarjeta: "microSD",
          Modelo: "RNR1",
        },
      },
      {
        title: "Detalles Técnicos",
        specs: {
          "Tiempio de Carga": "1 Hora",
          "Función de Cable": "Sin enredos",
          "Peso del Producto": "40 Gramos",
          Resistencia: "Resistente al agua",
          "Rango de Frecuencia": "20 Hz - 20.000 Hz",
        },
      },
      {
        title: "Características",
        specs: {
          "Número de productos": "1",
          Dimensiones: "5 x 5x 3 cm; 40 g",
          "Ranuras de memoria": "1 slot",
          "Plataforma de Hardware": "Reproductor MP3, Smartphone",
          Material: "Plástico",
        },
      },
      {
        title: "Especificaciones",
        specs: {
          "Alcance Máximo": "25 metros",
          "Potencia nominal de la batería": "400",
          "Compatible con tecnología Bluetooth": "Sí",
          Recargable: "Sí",
          Fabricante: "Brothers Turvey",
        },
      },
    ],
    brand: "Runar",
  },

  {
    id: "electronico-003",
    name: "Cable de carga rápida USB-C a USB",
    price: 100,
    //originalPrice: 420,
    image: "hdmigana8.jpg",
    badge: "Popular",
    rating: 5,
    reviews: 58,
    hasColors: true,
    colors: ["#000000"],
  },

  {
    id: "electronico-004",
    name: "Convertidor HDMI a VGA con Audio",
    price: 100,
    //originalPrice: 350,
    image: "mini.jpeg",
    badge: "Limitado",
    rating: 4,
    reviews: 41,
    hasColors: true,
    colors: ["#000000FF"],
  },
];
