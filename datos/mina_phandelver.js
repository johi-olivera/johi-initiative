agregarCampana({
  nombre: "La mina perdida de Phandelver",
  bajada: "Aventura de Phandalin",
  estado: "En curso",
  color: "#22365f",      // color de la tapa y del encabezado
  emblema: "espada",      // torre, luna, espada o llama

  proximaSesion: {
    fecha: "2026-12-27", // año-mes-día
    nota: "A definir lugar",
  },

  personajes: [
    { // Hazel Meadowlark
      nombre: "Hazel Meadowlark",
      jugador: "Johi",
      especie: "Hada",
      clase: "Bardo",
      nivel: 1,
      origen: "Artista, Cantante",
      alineamiento: "Caótica buena",
      imagen: "img/campanas/mina_phandelver/personajes/hazel.png",
      frase: "Más pronto que tarde estaré bajo tierra, más pronto que tarde me vas a extrañar.",

      vida: 10,
      ca: 13,
      velocidad: "30",

      atributos: { FUE: 11, DES: 15, CON: 14, INT: 14, SAB: 16, CAR: 18 },
      salvaciones: ["DES", "CAR"],
      habilidades: ["Acrobacias", "Engaño", "Interpretación", "Persuasión", "Supervivencia"],

      ataques: [
        { nombre: "Arco corto", bono: 4, dano: "1d6+2 perforante" },
        { nombre: "Daga", bono: 4, dano: "1d4+2 perforante" },
        { nombre: "Burla cruel", dano: "1d4 psíquico" },
        { nombre: "Onda atronadora", dano: "2d8 sónico" },
        { nombre: "Susurros disonantes", dano: "3d6 psíquico" },
      ],

      rasgos: [
        { nombre: "Magia de hada", texto: "Conoces: Magia Druidica (truco), Fuego Feérico (n3), Agrandar/Reducir (n5)" },
        { nombre: "Vuelo", texto: "Tu velocidad de vuelo es igual a tu velocidad al caminar." },
        { nombre: "Rasgo: A petición popular", texto: "Puedes conseguir alojamiento y comida gratis a cambio de una actuación por noche." },
        { nombre: "Conjuración ritual", texto: "Puedes lanzar como ritual cualquier conjuro de bardo que conozcas y sea ritual." },
        { nombre: "Inspiración de bardo", texto: "Inspiración (1d6) para prueba de habilidad, tirada de ataque o salvación." },
        { nombre: "Foco arcano", texto: "Puedes usar un instrumento musical como foco arcano para tus conjuros." },
      ],

      inventario: ["Arco corto, Daga", "Armadura de cuero", "Equipo de actor", "Lira, Flauta de Pan", "Una vieja llave"],
      otras: [
        "Armas: Armas simples, ballesta de mano, espada larga/ropera/corta", 
        "Armaduras: Armadura ligera", 
        "Herramientas: Kit de disfraz, Lira, Flauta de Pan, Laúd, Tambor", 
        "Idiomas: Común, Silvano"
      ],
      trasfondo: `
        Hazel Meadowlark es un hada del Bosque de Tethir, criada en la fe de Sune por una sacerdotisa que le enseñó a cantar y a creer que nada bello debería vivir en una jaula. La curiosidad la llevó fuera del bosque, donde unos tramperos la atraparon y la vendieron en Athkatla. Durante tres años cantó en una jaula dorada para la nobleza bajo el nombre de Evangeline.

        Cuando cantó demasiado sobre los fieles que desaparecían, la vendieron a la Cosecha Silenciosa, el juego secreto en el que la nobleza de Amn enfrenta a muerte a veinticuatro creyentes, uno por cada dios. Durante la preparación quedó atrapada entre dos herederos rivales: Cassian Velcarro, su curador, y Orlena Mirandesh, la curadora de su mayor enemiga. En el Bosque de los Peregrinos, embrujado por los fieles que la nobleza masacró años atrás, Haze ganó sin fuerza: cantó, y los muertos la protegieron.

        En la gala de la victoria, alguien le abrió el hierro de las alas y escapó volando entre fuegos artificiales. Nunca supo si fue Cassian u Orlena. Ahora Cassian ocupará su lugar en la próxima Cosecha, y Haze es la única ganadora en treinta años que puede contar la verdad.
      `,
    },
    { // Thalissa
      nombre: "Thalissa",
      jugador: "Cathy",
      especie: "Eladrin",
      clase: "Guerrera",
      nivel: 1,
      origen: "Gladiadora",
      alineamiento: "Caótica neutral",
      imagen: "img/campanas/mina_phandelver/personajes/thalissa.png",
      frase: "Frase",

      vida: 12,
      ca: 16,
      velocidad: "30",

      atributos: { FUE: 17, DES: 14, CON: 15, INT: 11, SAB: 13, CAR: 8 },
      salvaciones: ["FUE", "CON"],
      habilidades: ["Acrobacias", "Atletismo", "Interpretación", "Intimidación", "Percepción"],

      ataques: [
        { nombre: "Espada larga", bono: 5, dano: "1d8+5 cortante (V)" },
        { nombre: "Hacha de mano", bono: 5, dano: "1d6+5 cortante" },
        { nombre: "Tridente", bono: 5, dano: "1d6+5 perforante" },
      ],

      rasgos: [
        { nombre: "Rasgo", texto: "Descripción" },
      ],

      inventario: [""],
      otras: [
        "Armas: ", 
        "Armaduras: ", 
        "Herramientas: ", 
        "Idiomas: "
      ],
      trasfondo: ``,
      
    },
    { // Elorian
      nombre: "Elorian Donovan",
      jugador: "Nico",
      especie: "Semielfo",
      clase: "Clérigo",
      nivel: 1,
      origen: "Acólito, Dominio de Luz",
      alineamiento: "Caótico bueno",
      imagen: "img/campanas/mina_phandelver/personajes/elorian.png",
      frase: "Rezo por vos.",

      vida: 12,
      ca: 16,
      velocidad: "30",

      atributos: { FUE: 13, DES: 14, CON: 16, INT: 10, SAB: 20, CAR: 10 },
      salvaciones: ["SAB", "CAR"],
      habilidades: ["Investigación", "Percepción", "Perspicacia", "Persuasión", "Religión"],

      ataques: [
        { nombre: "Maza", bono: +3, dano: "1d6+3 contundente" },
      ],

      rasgos: [
        { nombre: "Truco Adicional", texto: "Ganas el truco luz." },
        { nombre: "Visión en la oscuridad", texto: "Puedes ver luz tenue hasta los 60 pies como si fuera plena luz, y en la oscuridad como si fuera luz tenue." },
        { nombre: "Ascendencia Feérica", texto: "Tienes ventaja en las tiradas de salvación contra Encantamiento, y no puedes ser dormido mediante la magia." },
      ],

      inventario: ["Maza, ballesta ligera", "Cota de escamas, escudo", "Equipo de sacerdote", "Símbolo sagrado"],
      otras: [
        "Armas: Armas sencillas", 
        "Armaduras: Armadura ligera y mediana, escudos", 
        "Herramientas: ", 
        "Idiomas: Común, Élfico",
      ],
      trasfondo: ``,
    },
    { // Brynn
      nombre: "Brynn",
      jugador: "Mili",
      especie: "Firbolg",
      clase: "Bárbara",
      nivel: 1,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/mina_phandelver/personajes/brynn.jpeg",
      frase: "Frase",

      vida: 0,
      ca: 0,
      velocidad: "0",

      atributos: { FUE: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 },
      salvaciones: [],
      habilidades: [],

      ataques: [
        { nombre: "Nombre", bono: 0, dano: "Daño" },
      ],

      rasgos: [
        { nombre: "Rasgo", texto: "Descripción" },
      ],

      inventario: [""],
      otras: [
        "Armas: ", 
        "Armaduras: ", 
        "Herramientas: ", 
        "Idiomas: "
      ],
      trasfondo: ``,
    },
    { // Ayla
      nombre: "Ayla",
      jugador: "Male",
      especie: "Firbolg",
      clase: "Druida",
      nivel: 1,
      origen: "Forastera",
      alineamiento: "Neutral buena",
      imagen: "img/campanas/mina_phandelver/personajes/ayla.png",
      frase: "Todo ser vivo merece cuidado y respeto.",

      vida: 10,
      ca: 14,
      velocidad: "30",

      atributos: { FUE: 13, DES: 13, CON: 14, INT: 10, SAB: 17, CAR: 8 },
      salvaciones: ["INT", "SAB"],
      habilidades: ["Atletismo", "Percepción", "Supervivencia", "Trato con animales"],

      ataques: [
        { nombre: "Bastón", bono: 5, dano: "1d8+3 contundente" },
        { nombre: "Látigo de espinas", dano: "1d6 perforante" },
      ],

      rasgos: [
        { nombre: "Magia de firbolg", texto: "Conoces: Detectar magia y Disfrazarse." },
        { nombre: "Paso oculto", texto: "Puede volverse invisible como acción adicional." },
        { nombre: "Constitución poderosa", texto: "Cuentas como un tamaño mayor" },
        { nombre: "Habla de las bestias y las hojas", texto: "Tienes la capacidad de comunicarte de manera limitada con las bestias, las plantas y la vegetación." },
      ],

      inventario: ["Kit de herborista, equipo de explorador", "Bastón de madera", "Escudo de madera, armadura de cuero"],
      otras: [
        "Armas: Bastones, cimitarras, clavas, dagas, dardos, hoces, hondas, lanzas, mazas", 
        "Armaduras: Armadura ligera, armadura media, escudos", 
        "Herramientas: Kit de herboristería", 
        "Idiomas: Común, Élfico, Gigante"
      ],
      trasfondo: `
      Ayla es curiosa, inocente y algo torpe. Tiene una mirada muy particular sobre el mundo: suele prestar atención a detalles que los demás pasan por alto y hacer preguntas inesperadas, a veces en los momentos menos oportunos.

      No es tonta, pero sí bastante ingenua respecto de las costumbres del mundo exterior. Como nunca había salido de su comunidad, desconoce muchas cosas que para otros son cotidianas: el dinero, las posadas, los comerciantes o las normas sociales de los pueblos.

      Es cariñosa, sensible y tiene buenas intenciones, aunque su entusiasmo no siempre viene acompañado de coordinación física. Es bastante torpe y distraída: tropieza con raíces que conoce de toda la vida, se engancha con las ramas más bajas, calcula mal los espacios al pasar por algún sitio y tiene una habilidad particular para tirar cosas justo cuando intenta acomodarlas.
        `,
    },
  ],

  // De la más vieja a la más nueva: la última de la lista es la que sale en el inicio.
  // El número de sesión se pone solo.
  sesiones: [
    {
      titulo: "Camino a Phandalin",
      fecha: "2026-12-20",
      resumen: "Una emboscada en el camino llevó al grupo hasta una [[Guarida goblin|guarida goblin]], donde rescataron a [[Sildar Hallwinter|Sildar]]. De [[Gundren Rockseeker|Gundren]], todavía ni rastro.",
      texto: `
        El grupo viajaba hacia [[Phandalin]] con un carro de provisiones de [[Gundren Rockseeker]], que se había adelantado junto a [[Sildar Hallwinter]].

        ## La emboscada
        En el camino aparecieron dos caballos muertos: eran los de Gundren y Sildar. Enseguida atacaron **seis goblins**. El grupo ganó el combate y encontró el sendero por el que había escapado uno de ellos, pero decidió seguir viaje.

        ## Phandalin
        En el pueblo los recibió [[Elmar Barthen]], amigo de Gundren, que les pagó **10 po a cada uno**. Les contó que Gundren nunca había llegado, y que estaba entusiasmado por algo que había encontrado con sus dos hermanos.

        ## Tras el rastro
        De vuelta en la emboscada, siguieron el sendero y esquivaron dos trampas: desarmaron el lazo y dejaron el pozo como estaba.

        El camino terminaba en una caverna bajo una colina, la [[Guarida goblin]]. Afuera pelearon contra tres goblins y dejaron a uno con vida para interrogarlo. Después lo ataron y lo tiraron al pozo.

        Antes de entrar, se alejaron para descansar. A mitad del descanso, una **araña gigante** bajó de un árbol. [[Elorian]] le dio una de sus raciones y la araña se fue.

        ## La guarida
        Pasaron de largo una sala con lobos encadenados. Más adelante, un goblin los vio desde un puente. Se metieron por un pasillo a la izquierda justo a tiempo: a sus espaldas, el agua inundó el pasillo principal.

        Tras una cornisa que se desmoronó, llegaron a una sala con cinco goblins alrededor de un fuego. Al fondo, junto a una escalera, había otro que parecía estar al mando. Sildar estaba ahí, atado a una estalagmita.

        - [[Elorian]] incineró a los cinco goblins de una sola vez.
        - [[Thalissa]] liberó a Sildar, que logró esquivar al jefe cuando quiso agarrarlo.
        - [[Brynn]] le atravesó el pecho al jefe con una jabalina y lo dejó clavado en la estalagmita.
      `,
    },
  ],

  misiones: [
    { nombre: "Escoltar las provisiones", estado: "Completada", detalle: "Llevar el carro de Gundren a Phandalin. Barthen pagó 10 po a cada uno." },
    { nombre: "Encontrar a Gundren", estado: "Activa", detalle: "Nunca llegó a Phandalin. Sus caballos aparecieron muertos en el camino." },
  ],

  mundo: {

    mapa: "img/campanas/mina_phandelver/mapas/region_arco1.png",
    
    lugares: [
      { nombre: "Phandalin",
        tipo: "Pueblo",
        texto: "El destino de las provisiones. Ahí vive Elmar Barthen.",
        imagen: "img/campanas/mina_phandelver/mapas/phandalin.png",
      },
      { nombre: "Guarida goblin",
        tipo: "Caverna",
        texto: "Bajo una colina, al final del sendero de la emboscada. Hay lobos encadenados y un puente vigilado.",
        // imagen: "",
      },
    ],
  },

  npcs: [
    { nombre: "Gundren Rockseeker",
      tipo: "Quien los contrató",
      texto: "Encontró algo junto a sus dos hermanos. Está desaparecido.",
      imagen: "img/campanas/mina_phandelver/npcs/gundren_rockseeker.png", encuadre: { x: 41, y: 6, zoom: 1.9 },
    },
    { nombre: "Sildar Hallwinter",
      tipo: "Compañero de viaje de Gundren",
      texto: "El grupo lo rescató de la guarida goblin.",
      imagen: "img/campanas/mina_phandelver/npcs/sildar_hallwinter.png", encuadre: { x: 58, y: 3, zoom: 1.7 },
    },
    { nombre: "Elmar Barthen",
      tipo: "Amigo de Gundren",
      texto: "Recibió las provisiones en Phandalin.",
      imagen: "img/campanas/mina_phandelver/npcs/elmar_barthen.png", encuadre: { x: 53, y: 2, zoom: 1.5 },
    },
  ],
});
