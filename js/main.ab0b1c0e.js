/**
 * Tanta Argentina - Main Interactive Script
 * Handcrafted with multi-language support (ES / EN) and dynamic filtering
 */

// === 1. DATA SOURCES (TRANSLATED & FULLY POPULATED) ===

const TRANSLATIONS = {
  es: {
    nav_about: "El Espacio",
    nav_menu: "Nuestra Carta",
    nav_reviews: "Opiniones",
    nav_location: "Contacto y Horarios",
    btn_call: "+54 11 7617-6632",
    hero_status: "Abierto Hoy · 12:00 PM – 00:00 AM",
    hero_desc: "Una propuesta gastronómica vibrante firmada por el chef Gastón Acurio. Platos icónicos peruanos, fusiones únicas y coctelería de autor rodeados de un ecosistema botánico encantador.",
    hero_reviews_count: "(8700+ opiniones)",
    btn_explore_menu: "Explorar Menú Completo",
    btn_reserve: "Llamar a Reservar",
    hero_card_tag: "Ambiente Cálido y Exclusivo",
    hero_card_title: "Tonos cálidos, iluminación de diseño y vegetación natural.",
    about_subtitle: "Nuestra Filosofía Espacial",
    about_title: "Un Mini Bosque Verde Entre Luces Cálidas y Texturas Naturales",
    about_desc_1: "En Tanta Argentina, la experiencia va más allá del plato. Diseñado con una arquitectura moderna dominada por tonos marrones terrosos, madera y estructuras acristaladas que alojan frondosos ecosistemas verdes con iluminación tenue.",
    about_desc_2: "Ya sea para un almuerzo distendido, una cena romántica o brindar con nuestros tragos emblemáticos como el Pisco Sour, cada rincón está pensado para el disfrute y la calma.",
    about_box_title: "Sabor Auténtico",
    about_box_desc: "Ingredientes frescos y técnicas peruanas tradicionales con toques urbanos.",
    about_chef_title: "Concepto y Gastronomía",
    about_loc_title: "Ubicación Privilegiada",
    menu_subtitle: "Gastronomía Peruana & Fusion",
    menu_title: "NUESTRA CARTA",
    menu_desc: "Todos los platos preparados con ingredientes de máxima frescura. Todos los precios están expresados en ARS.",
    cat_all: "✨ Todos",
    cat_piqueos: "🥟 Los Piqueos",
    cat_ensaladas: "🥗 Ensaladas",
    cat_sangunches: "🥪 Los Sánguches",
    cat_pastas: "🍝 Las Pastas",
    cat_platos_tanta: "🍲 Los Platos de Tanta",
    cat_peruanos: "🇵🇪 Platos Peruanos",
    cat_postres: "🍰 Los Postres",
    reviews_subtitle: "Experiencias Reales",
    reviews_title: "Lo Que Dicen Nuestros Comensales",
    reviews_total_count: "Más de 8700 reseñas",
    loc_subtitle: "Encuéntranos",
    loc_title: "Visítanos en Retiro",
    loc_desc: "Ubicados en una zona célebre de Buenos Aires, listos para brindarte la mejor experiencia culinaria.",
    loc_address_label: "Dirección",
    loc_phone_label: "Teléfono de Contacto",
    loc_hours_title: "Horarios de Atención",
    day_mon: "Lunes",
    day_tue: "Martes",
    day_wed: "Miércoles",
    day_thu: "Jueves",
    day_fri: "Viernes",
    day_sat: "Sábado",
    day_sun: "Domingo",
    btn_open_maps: "Abrir en Google Maps",
    mob_call: "Llamar",
    mob_menu: "Ver Menú"
  },
  en: {
    nav_about: "Atmosphere",
    nav_menu: "Menu",
    nav_reviews: "Reviews",
    nav_location: "Contact & Hours",
    btn_call: "+54 11 7617-6632",
    hero_status: "Open Today · 12:00 PM – 00:00 AM",
    hero_desc: "A vibrant culinary experience signed by chef Gastón Acurio. Iconic Peruvian flavors, unique fusion creations, and craft cocktails surrounded by an enchanting indoor botanical space.",
    hero_reviews_count: "(8700+ reviews)",
    btn_explore_menu: "Explore Full Menu",
    btn_reserve: "Call to Reserve",
    hero_card_tag: "Warm & Exclusive Setting",
    hero_card_title: "Earthy brown tones, warm lighting, and lush greenery behind glass.",
    about_subtitle: "Our Space & Atmosphere",
    about_title: "A Mini Green Forest Surrounded by Warm Lights & Earthy Tones",
    about_desc_1: "At Tanta Argentina, the dining experience goes beyond the plate. Designed with modern architecture featuring rich brown tones, wood, and glass-encased green gardens under soft ambient glow.",
    about_desc_2: "Whether for a relaxed lunch, a romantic dinner, or enjoying our signature Pisco Sour, every corner is crafted for comfort and memorable moments.",
    about_box_title: "Authentic Flavor",
    about_box_desc: "Fresh local ingredients combined with traditional Peruvian heritage.",
    about_chef_title: "Concept & Gastronomy",
    about_loc_title: "Prime Location",
    menu_subtitle: "Peruvian Culinary Arts & Fusion",
    menu_title: "OUR MENU",
    menu_desc: "Every dish is freshly prepared with the finest ingredients. All prices are in ARS.",
    cat_all: "✨ All Items",
    cat_piqueos: "🥟 Starters & Bites",
    cat_ensaladas: "🥗 Salads",
    cat_sangunches: "🥪 Sandwiches",
    cat_pastas: "🍝 Pastas",
    cat_platos_tanta: "🍲 Tanta Specialties",
    cat_peruanos: "🇵🇪 Classic Peruvian",
    cat_postres: "🍰 Desserts",
    reviews_subtitle: "Real Guest Experiences",
    reviews_title: "What Our Diners Say",
    reviews_total_count: "Over 8700+ reviews",
    loc_subtitle: "Find Us",
    loc_title: "Visit Us in Retiro",
    loc_desc: "Located in the heart of Buenos Aires, ready to welcome you with exception food and atmosphere.",
    loc_address_label: "Address",
    loc_phone_label: "Contact Phone",
    loc_hours_title: "Opening Hours",
    day_mon: "Monday",
    day_tue: "Tuesday",
    day_wed: "Wednesday",
    day_thu: "Thursday",
    day_fri: "Friday",
    day_sat: "Saturday",
    day_sun: "Sunday",
    btn_open_maps: "Open in Google Maps",
    mob_call: "Call Us",
    mob_menu: "View Menu"
  }
};

const MENU_DATA = [
  {
    category: "piqueos",
    title_es: "🥟 LOS PIQUEOS",
    title_en: "🥟 STARTERS & BITES",
    items: [
      {
        name_es: "LAS CROQUETAS DE CHOCLO CON QUESO",
        name_en: "CORNN & CHEESE CROQUETTES",
        desc_es: "Acompañadas de salsa de rocoto",
        desc_en: "Served with spicy rocoto chili pepper dip",
        price: "$19.600"
      },
      {
        name_es: "LAS GYOZAS",
        name_en: "PAN-SEARED GYOZAS",
        desc_es: "Doraditas a la plancha, rellenas de pollo y salsa Tokio",
        desc_en: "Pan-seared golden dumplings stuffed with chicken and Tokio sauce",
        price: "$19.000"
      },
      {
        name_es: "LA TORTILLA DE PAPAS",
        name_en: "SPANISH POTATO OMELETTE",
        desc_es: "De papa y cebolla con huevos de corral y pancito grillado",
        desc_en: "Potato and onion omelette with free-range eggs and grilled bread",
        price: "$14.000"
      },
      {
        name_es: "LOS WANTANES DE LANGOSTINOS",
        name_en: "SHRIMP WONTONS",
        desc_es: "Con su cremita estilo chifa",
        desc_en: "Crispy wontons filled with shrimp, served with Chifa style dipping cream",
        price: "$21.500"
      },
      {
        name_es: "TIRADITO CHIFERO",
        name_en: "CHIFA STYLE TROUT TIRADITO",
        desc_es: "De trucha con leche de tigre chifera con tamarindo y sésamo",
        desc_en: "Trout slices bathed in Chifa tiger's milk with tamarind and sesame",
        price: "$28.000"
      },
      {
        name_es: "LOS TEQUEÑOS LIMEÑOS",
        name_en: "LIMA-STYLE TEQUEÑOS",
        desc_es: "De lomo saltado",
        desc_en: "Crispy tequeños filled with sautéed beef lomo saltado",
        price: "$19.000"
      },
      {
        name_es: "LA EMPANADA",
        name_en: "LOMO SALTADO EMPANADA",
        desc_es: "De lomo saltado, espolvoreada con azúcar impalpable",
        desc_en: "Filled with stir-fried lomo saltado beef, lightly dusted with powdered sugar",
        price: "$9.500"
      },
      {
        name_es: "LAS WINGS POP BRÓSTER",
        name_en: "BRÓSTER POP WINGS",
        desc_es: "Glaseadas en salsa coreano-limeña dulce y picante",
        desc_en: "Crispy chicken wings glazed in sweet & spicy Korean-Lima sauce",
        price: "$16.500"
      }
    ]
  },
  {
    category: "ensaladas",
    title_es: "🥗 ENSALADAS",
    title_en: "🥗 SALADS",
    items: [
      {
        name_es: "BARRANCO",
        name_en: "BARRANCO SALAD",
        desc_es: "Quinua, tomate, pepino, cebolla, aceitunas negras, queso fresco, choclo, palta, rocoto, frijolitos, hierbabuena, hummus de habas y pita chips.",
        desc_en: "Quinoa, tomato, cucumber, onion, black olives, fresh cheese, corn, avocado, rocoto, beans, mint, lima bean hummus & pita chips.",
        price: "$26.000"
      },
      {
        name_es: "CESARS BRÓSTER",
        name_en: "BRÓSTER CHICKEN CAESAR",
        desc_es: "Pechugas de pollo bróster, lechuga romana, crutones, láminas de parmesano y vinagreta Cesars",
        desc_en: "Crispy bróster chicken breast, romaine lettuce, croutons, parmesan shavings & Caesar dressing",
        price: "$20.300"
      },
      {
        name_es: "COBB",
        name_en: "COBB TANTA SALAD",
        desc_es: "Pechuga de pollo, queso azul, lechugas, tocino, palta, champiñones, tomate, huevo y vinagreta Dijon",
        desc_en: "Chicken breast, blue cheese, mixed greens, bacon, avocado, mushrooms, tomato, egg & Dijon dressing",
        price: "$24.500"
      }
    ]
  },
  {
    category: "sangunches",
    title_es: "🥪 LOS SÁNGUCHES",
    title_en: "🥪 SANDWICHES",
    items: [
      {
        name_es: "EL CORDON BLEU",
        name_en: "CORDON BLEU SANDWICH",
        desc_es: "Con milanesa de pollo rellena de jamón y queso en pan ciabatta",
        desc_en: "Chicken milanese filled with ham and cheese served on ciabatta bread",
        price: "$19.500"
      },
      {
        name_es: "LA HAMBURGUESA TANTA",
        name_en: "TANTA SPECIAL BURGER",
        desc_es: "Con queso, salsa Tanta, lechuga, tomate, cebolla, pickles, papas al hilo y papitas fritas",
        desc_en: "Cheese burger with Tanta sauce, lettuce, tomato, onion, pickles, shoestring potatoes & French fries",
        price: "$20.500"
      }
    ]
  },
  {
    category: "pastas",
    title_es: "🍝 LAS PASTAS",
    title_en: "🍝 PASTA DISHES",
    items: [
      {
        name_es: "FETTUCCINE DE INFANCIA",
        name_en: "CHILDHOOD FETTUCCINE",
        desc_es: "Fettuccine a la crema con pollo, jamón y champiñones gratinados con queso parmesano",
        desc_en: "Creamy fettuccine with chicken, ham, and mushrooms baked with parmesan cheese",
        price: "$25.800"
      },
      {
        name_es: "LA PASTA DE LA NONNA",
        name_en: "NONNA'S BEEF STEW PASTA",
        desc_es: "En salsa de estofado de carne al vino con champiñones, mantequilla y parmesano",
        desc_en: "Pasta in rich wine beef stew sauce with mushrooms, butter, and parmesan",
        price: "$27.000"
      },
      {
        name_es: "CODITOS CON MILANESA HUANCAYO NAPOLI",
        name_en: "HUANCAYO NAPOLI ELBOWS & MILANESE",
        desc_es: "Con crema a la huancaína y cubiertos de una milanesa de pollo a la napolitana",
        desc_en: "Elbow pasta in creamy Huancaína sauce topped with chicken Neapolitan milanese",
        price: "$36.000"
      },
      {
        name_es: "TALLARINES CASEROS",
        name_en: "HOMEMADE NOODLES WITH PESTO",
        desc_es: "Con pollo, crema de pesto limeño, cubiertos por una milanesa y un toque de huancaína",
        desc_en: "Fresh noodles with chicken in Lima pesto sauce, topped with chicken milanese and Huancaína cream",
        price: "$31.000"
      },
      {
        name_es: "RAVIOLES DE ASADO",
        name_en: "BRAISED BEEF RAVIOLI",
        desc_es: "Bañados en su propio jugo al vino tinto, con cremita de mostaza y parmesano",
        desc_en: "House ravioli bathed in red wine reduction with a touch of mustard cream and parmesan",
        price: "$29.500"
      },
      {
        name_es: "RAVIOLES DE LOS ANDES",
        name_en: "ANDES CORN RAVIOLI",
        desc_es: "De choclo con mantequilla y huacatay",
        desc_en: "Sweet corn filled ravioli tossed in butter and Andean huacatay herb",
        price: "$24.500"
      }
    ]
  },
  {
    category: "platos_tanta",
    title_es: "🍲 LOS PLATOS DE TANTA",
    title_en: "🍲 TANTA SPECIALTIES",
    items: [
      {
        name_es: "EL AEROPUERTO DE QUINUA",
        name_en: "QUINOA AEROPUERTO RICE",
        desc_es: "Chaufa aeropuerto de quinua orgánica con pollo y verduras, cubierto de tortilla y salsa de ajo picante",
        desc_en: "Organic quinoa chaufa stir-fry with chicken and veggies, topped with egg omelette and spicy garlic sauce",
        price: "$35.000"
      },
      {
        name_es: "EL CHANCHITO TAIWÁN",
        name_en: "TAIWAN CRISPY PORK",
        desc_es: "Con chanchito crocante a la miel spicy, huevo frito, ensalada de pepino, sobre chaufa blanco",
        desc_en: "Crispy glazed pork in spicy honey, fried egg, cucumber salad over white chaufa rice",
        price: "$25.000"
      },
      {
        name_es: "EL ARROZ CON CHANCHO",
        name_en: "PERUVIAN PORK RICE",
        desc_es: "Arroz al wok, con adobo de cerdo, chicharrón de panceta, chorizo, choclo, pimientos, col y criolla de rabanito y palta",
        desc_en: "Wok-fried rice with marinated pork, pork belly chicharrón, chorizo, corn, peppers, cabbage & avocado salsa",
        price: "$32.000"
      },
      {
        name_es: "EL POLLO DE LA INFANCIA",
        name_en: "CLASSIC ROAST CHICKEN",
        desc_es: "Pollo al horno en su jugo, con arroz con choclo y ensalada rusa",
        desc_en: "Oven-roasted chicken in pan juice, served with corn rice and potato salad",
        price: "$28.000"
      },
      {
        name_es: "EL ASADO DE LA ABUELA",
        name_en: "GRANDMA'S BRAISED ROAST",
        desc_es: "Asado mechado y guisado en su salsa con puré de papa amarilla, arroz con choclo y criolla",
        desc_en: "Slow-braised shredded roast beef in sauce with yellow potato puree, corn rice and criolla salsa",
        price: "$28.000"
      },
      {
        name_es: "EL RISOTTO DE CHUPE",
        name_en: "SHRIMP CHUPE RISOTTO",
        desc_es: "Cremoso risotto de poros, arverjas y choclito en salsa de chupe de langostinos",
        desc_en: "Creamy leek, pea and sweet corn risotto in rich Peruvian shrimp chupe reduction",
        price: "$30.000"
      },
      {
        name_es: "ESTOFADO DE RES AL VINO TINTO",
        name_en: "RED WINE BEEF STEW",
        desc_es: "Con cebollitas, champiñones y tocino, con fettuccine a la crema",
        desc_en: "Braised beef stew with pearl onions, mushrooms and bacon served with creamy fettuccine",
        price: "$32.000"
      },
      {
        name_es: "TRUCHA A LA MEUNIER",
        name_en: "TROUT MEUNIER",
        desc_es: "Con papa dorada, salsa meunier, crutones y aceite de oliva",
        desc_en: "Pan-fried trout with golden potatoes, classic meunier sauce, croutons and olive oil",
        price: "$35.000"
      }
    ]
  },
  {
    category: "peruanos",
    title_es: "🇵🇪 LOS PLATOS PERUANOS DE SIEMPRE",
    title_en: "🇵🇪 CLASSIC TRADITIONAL PERUVIAN",
    items: [
      {
        name_es: "LA PAPA A LA HUANCAÍNA",
        name_en: "PAPA A LA HUANCAÍNA",
        desc_es: "La amarilla cremosita con su huevo y aceituna",
        desc_en: "Creamy boiled yellow potato with spicy ají amarillo cheese sauce, boiled egg & olive",
        price: "$25.000"
      },
      {
        name_es: "LAS CAUSAS (ATÚN)",
        name_en: "CAUSA - TUNA",
        desc_es: "Causa limeña con fresca ensalada de atún y palta",
        desc_en: "Layered yellow potato cake with seasoned tuna salad and avocado",
        price: "$21.300"
      },
      {
        name_es: "LAS CAUSAS (POLLO)",
        name_en: "CAUSA - CHICKEN",
        desc_es: "Causa limeña suave rellena de pollo desmenuzado y mayonesa",
        desc_en: "Traditional potato cake layered with shredded chicken salad and avocado",
        price: "$20.300"
      },
      {
        name_es: "LAS CAUSAS (LANGOSTINOS)",
        name_en: "CAUSA - SHRIMP",
        desc_es: "Causa limeña especial con sabrosos langostinos",
        desc_en: "Gourmet yellow potato cake topped with marinated tender shrimp",
        price: "$25.000"
      },
      {
        name_es: "PAPAS RELLENAS DÚO",
        name_en: "DUO STUFFED POTATOES",
        desc_es: "Con su criolla, ocopa y crema de rocoto Dúo",
        desc_en: "Crispy potato croquettes stuffed with seasoned beef, served with ocopa & rocoto creams",
        price: "$14.500"
      },
      {
        name_es: "ANTICUCHOS DE CORAZÓN",
        name_en: "BEEF HEART ANTICUCHOS",
        desc_es: "Con papas doradas, choclo y salsas",
        desc_en: "Traditional grilled marinated beef heart skewers with golden potatoes and giant corn",
        price: "$19.300"
      },
      {
        name_es: "TIRADITO DOS CREMAS",
        name_en: "TWO-SAUCE TIRADITO",
        desc_es: "De pescado, bañado con sus dos cremas de ají amarillo y rocoto",
        desc_en: "Slices of fresh fish dressed with yellow pepper and red rocoto pepper emulsified creams",
        price: "$24.000"
      },
      {
        name_es: "CEBICHE CLÁSICO",
        name_en: "CLASSIC LIMA CEBICHE",
        desc_es: "De pescado en su versión clásica limeña al ají limo",
        desc_en: "Fresh fish marinated in lime juice with ají limo chili, red onions, sweet potato and corn",
        price: "$25.000"
      },
      {
        name_es: "PIQUEO CRIOLLO TANTA",
        name_en: "TANTA CRIOLLO SAMPLER (FOR SHARING)",
        desc_es: "Para compartir; tamalito verde, papa rellena, anticuchines de corazón, papa a la huancaína, yuca frita con ocopa y causa de pollo",
        desc_en: "Grand platter: green tamale, stuffed potato, mini anticuchos, huancaína potato, fried cassava with ocopa & chicken causa",
        price: "$41.000"
      },
      {
        name_es: "AJÍ DE GALLINA",
        name_en: "AJÍ DE GALLINA",
        desc_es: "Hecho según receta antigua, acompañado de papa y arroz con choclo",
        desc_en: "Shredded chicken in rich creamy yellow pepper sauce, served with boiled potato and corn rice",
        price: "$27.500"
      },
      {
        name_es: "TALLARINES SALTADOS CRIOLLOS AL WOK (POLLO)",
        name_en: "WOK STIR-FRIED NOODLES (CHICKEN)",
        desc_es: "Salteados con cebolla, tomate, ají y salsa de soya",
        desc_en: "Wok-fried noodles with chicken, red onions, tomatoes, peppers and soy glaze",
        price: "$32.000"
      },
      {
        name_es: "TALLARINES SALTADOS CRIOLLOS AL WOK (LOMO)",
        name_en: "WOK STIR-FRIED NOODLES (BEEF LOMO)",
        desc_es: "Salteados al wok con lomo tierno, tomates y cebollas",
        desc_en: "Wok-fried noodles with tender beef tenderloin, tomatoes, onions and soy glaze",
        price: "$35.900"
      },
      {
        name_es: "SALTADO CRIOLLO DE POLLO",
        name_en: "CHICKEN LOMO SALTADO",
        desc_es: "Con cebollas, tomates, ajíes, papas amarillas fritas y arroz con choclo",
        desc_en: "Stir-fried chicken strips with onions, tomatoes, crispy yellow fries and corn rice",
        price: "$30.000"
      },
      {
        name_es: "SALTADO CRIOLLO DE LOMO FINO DE RES",
        name_en: "BEEF TENDERLOIN LOMO SALTADO",
        desc_es: "Con cebollas, tomates, ajíes, papas amarillas fritas y arroz con choclo",
        desc_en: "Classic stir-fried beef tenderloin strips with onions, tomatoes, yellow fries and corn rice",
        price: "$36.000"
      }
    ]
  },
  {
    category: "postres",
    title_es: "🍰 LOS POSTRES",
    title_en: "🍰 DESSERTS",
    items: [
      {
        name_es: "LUCUMITA",
        name_en: "LUCUMITA TART",
        desc_es: "Tarta de cacao rellena de cremoso de chocolate con leche, con nibs de chocolate y quenelles de lúcuma",
        desc_en: "Cocoa tart filled with milk chocolate cream, cocoa nibs and lucuma quenelles",
        price: "$15.500"
      },
      {
        name_es: "BOMBÓN SUBLIME",
        name_en: "SUBLIME BONBON",
        desc_es: "Base de crocante con una mousse de maní bañado en chocolate con maní acompañado de una ganache de caramelo salado",
        desc_en: "Crunchy base topped with peanut mousse covered in chocolate-peanut coating & salted caramel ganache",
        price: "$11.000"
      },
      {
        name_es: "TORTA TRES LECHES CON DULCE DE LECHE",
        name_en: "TRES LECHES WITH DULCE DE LECHE",
        desc_es: "Bizcochuelo húmedo en tres leches de dulce de leche y relleno con dulce de leche acompañado con chantilly",
        desc_en: "Moist sponge soaked in dulce de leche three-milk blend, filled with caramel cream & chantilly",
        price: "$13.000"
      },
      {
        name_es: "LA CARIBEÑA",
        name_en: "LA CARIBEÑA MOUSSE",
        desc_es: "Mousse de dulce de leche relleno de crema de maracuyá, compota de ananá y mousse de coco; Bañado con brillo de maracuyá y quenelle de coco",
        desc_en: "Dulce de leche mousse filled with passion fruit cream, pineapple compote & coconut mousse",
        price: "$11.000"
      },
      {
        name_es: "CREMA VOLTEADA",
        name_en: "PERUVIAN FLAN (CREMA VOLTEADA)",
        desc_es: "Flan cremoso de leche condensada y leche evaporada, coronado con crema y dulce de leche",
        desc_en: "Rich condensed and evaporated milk flan topped with whipped cream and dulce de leche",
        price: "$11.000"
      },
      {
        name_es: "TRES LECHES CLÁSICO",
        name_en: "CLASSIC TRES LECHES",
        desc_es: "Bizcochuelo esponjoso bañado en tres leches acompañado de chantilly de vanilla",
        desc_en: "Traditional spongy cake soaked in sweet milk syrup topped with vanilla chantilly",
        price: "$13.000"
      },
      {
        name_es: "SUSPIRO LIMEÑO",
        name_en: "SUSPIRO DE LIMEÑA",
        desc_es: "Reducción de leche evaporada condensada con yemas y merengue italiano de Malamado",
        desc_en: "Slow-cooked caramel milk custard topped with fortified wine Italian meringue",
        price: "$13.000"
      },
      {
        name_es: "ESFERA DE CHOCOLATE",
        name_en: "DARK CHOCOLATE SPHERE",
        desc_es: "Mousse de chocolate amargo relleno de almendras garrapiñadas y toffee, base de galleta de coco, terciopelo de chocolate amargo con decorado de macarrón",
        desc_en: "Dark chocolate mousse sphere filled with caramelized almonds and toffee on coconut cookie crust",
        price: "$14.000"
      }
    ]
  }
];

const REVIEWS_DATA = [
  {
    author: "Clayton",
    rating: 5,
    text_es: "Si te gusta la comida asiática y la comida latina, y te encanta la idea de combinarlas en una sola explosión de sabor, este lugar es para ti. La decoración es impresionante y el servicio es excelente. Recomiendo mucho la experiencia.",
    text_en: "If you like Asian food and you like Latin food, and you like the idea of the two married together, becoming one infused flavor, then this place is for you. And the decor is stunning. The service is really good!"
  },
  {
    author: "Caitlynne Goodlett",
    rating: 4,
    text_es: "En general una experiencia maravillosa. La comida estuvo deliciosa (probamos el ceviche clásico, el ceviche dos cremas y el lomo saltado). El pisco sour estuvo genial. Un ambiente hermoso y muy recomendado.",
    text_en: "Overall a wonderful experience. The food was delicious (we had the Classico ceviche, dos cremas ceviche, and lomo saltado). The pisco sour hit and I highly recommend."
  },
  {
    author: "Robert Thijssen",
    rating: 4,
    text_es: "Gran diseño interior. Muy bien organizado y elegante, con un espacio verde rodeado de vidrio que te hace sentir cenando al lado de un mini bosque. Las porciones tienen el tamaño ideal.",
    text_en: "Great interior. Well organized, stylish with an outside green space surrounded by glass so it feels like you're sitting with a mini forest next to your table. Portions were just right size."
  },
  {
    author: "banana root",
    rating: 5,
    text_es: "Visitamos Tanta Argentina y fue un lugar verdaderamente acogedor. El ambiente es sensacional. ¡El servicio fue excelente, especialmente la atención de Ariana que hizo nuestra visita muy agradable! La comida deliciosa.",
    text_en: "We visited Tanta Argentina yesterday, and it was a truly cozy and welcoming place. The atmosphere was great! The service was excellent! The food was delicious, well-prepared."
  }
];

// === 2. STATE MANAGEMENT & RENDER LOGIC ===

let currentLang = 'es';
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initMobileMenu();
  renderMenu();
  renderReviews();
  setupCategoryFilters();
});

// Mobile menu drawer toggle
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
      });
    });
  }
}

// Language Switcher Setup
function initLanguageSwitcher() {
  const btnEs = document.getElementById('lang-es');
  const btnEn = document.getElementById('lang-en');

  btnEs.addEventListener('click', () => switchLanguage('es'));
  btnEn.addEventListener('click', () => switchLanguage('en'));
}

function switchLanguage(lang) {
  if (currentLang === lang) return;
  currentLang = lang;

  // Toggle active class on language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active', 'bg-[#ff2a85]', 'text-white');
    btn.classList.add('text-[#a89b93]');
  });

  const activeBtn = document.getElementById(`lang-${lang}`);
  if (activeBtn) {
    activeBtn.classList.add('active', 'bg-[#ff2a85]', 'text-white');
    activeBtn.classList.remove('text-[#a89b93]');
  }

  // Translate static UI elements
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      element.textContent = TRANSLATIONS[lang][key];
    }
  });

  // Re-render dynamic sections
  renderMenu();
  renderReviews();
}

// Setup Menu Category Filters
function setupCategoryFilters() {
  const filterBtns = document.querySelectorAll('.menu-cat-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cat = e.currentTarget.getAttribute('data-category');
      currentCategory = cat;

      // Active tab styling
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-[#ff2a85]', 'text-white', 'shadow-md', 'shadow-[#ff2a85]/30');
        b.classList.add('bg-[#231713]', 'text-[#c7b9b1]');
      });

      e.currentTarget.classList.add('active', 'bg-[#ff2a85]', 'text-white', 'shadow-md', 'shadow-[#ff2a85]/30');
      e.currentTarget.classList.remove('bg-[#231713]', 'text-[#c7b9b1]');

      renderMenu();
    });
  });
}

// Render Menu Function
function renderMenu() {
  const container = document.getElementById('menu-container');
  if (!container) return;

  container.innerHTML = '';

  const categoriesToRender = currentCategory === 'all'
    ? MENU_DATA
    : MENU_DATA.filter(c => c.category === currentCategory);

  categoriesToRender.forEach(catGroup => {
    const section = document.createElement('div');
    section.className = 'fade-in-section space-y-6';

    const groupTitle = currentLang === 'es' ? catGroup.title_es : catGroup.title_en;

    let itemsHtml = '';
    catGroup.items.forEach(item => {
      const name = currentLang === 'es' ? item.name_es : item.name_en;
      const desc = currentLang === 'es' ? item.desc_es : item.desc_en;

      itemsHtml += `
        <div class="menu-item-card bg-[#19110e] border border-[#31211b] p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-4">
              <h4 class="font-bold text-white text-base tracking-wide">${name}</h4>
              <span class="text-[#ffb800] font-extrabold text-sm whitespace-nowrap bg-[#261915] px-3 py-1 rounded-full border border-[#422d25]">
                ${item.price}
              </span>
            </div>
            <p class="text-xs text-[#b3a49b] mt-2 leading-relaxed">${desc}</p>
          </div>
        </div>
      `;
    });

    section.innerHTML = `
      <div class="flex items-center gap-4 pb-2 border-b border-[#36241e]">
        <h3 class="font-heading font-extrabold text-xl sm:text-2xl text-[#ff2a85] tracking-wide">
          ${groupTitle}
        </h3>
        <span class="text-xs font-semibold text-[#8c7b72] bg-[#231713] px-2.5 py-1 rounded-full">
          ${catGroup.items.length}
        </span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${itemsHtml}
      </div>
    `;

    container.appendChild(section);
  });
}

// Render Reviews Function
function renderReviews() {
  const container = document.getElementById('reviews-container');
  if (!container) return;

  container.innerHTML = '';

  REVIEWS_DATA.forEach(rev => {
    const text = currentLang === 'es' ? rev.text_es : rev.text_en;
    
    // Generate star strings
    const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);

    const card = document.createElement('div');
    card.className = 'bg-[#1a110e] border border-[#33231c] p-6 rounded-2xl flex flex-col justify-between hover:border-[#ff2a85]/40 transition-all';
    
    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-[#ffb800] text-sm font-bold tracking-widest">${stars}</span>
          <span class="text-[10px] text-[#ff2a85] bg-[#ff2a85]/10 px-2.5 py-1 rounded-full font-bold uppercase">Verificado</span>
        </div>
        <p class="text-sm text-[#d4c8bf] leading-relaxed italic">"${text}"</p>
      </div>
      <div class="pt-4 mt-4 border-t border-[#2d1e18] flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ff2a85] to-[#ffb800] flex items-center justify-center font-bold text-white text-xs">
          ${rev.author.charAt(0).toUpperCase()}
        </div>
        <div>
          <h4 class="text-xs font-bold text-white">${rev.author}</h4>
          <span class="text-[10px] text-[#a89b93]">Google Reviewer</span>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}