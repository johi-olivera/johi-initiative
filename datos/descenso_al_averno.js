// OJO: este archivo es público. Acá va solo lo que los jugadores pueden saber.
agregarCampana({
  nombre: "Descenso al Averno",
  bajada: "Una ciudad santa desapareció de la noche a la mañana. Todos dicen que Puerta de Baldur es la próxima.",
  estado: "Por empezar",
  color: "#9b1c2e",      // color de la tapa y del encabezado
  emblema: "llama",      // torre, luna, espada o llama

  proximaSesion: {
    fecha: "Sesión cero, a confirmar", // cuando haya día: "2027-01-15"
    nota: `
      Para traer pensado:

      - Un personaje de **nivel 1**.
      - Por qué está en [[Puerta de Baldur]] y a quién conoce ahí.
      - Tres cosas que le dan miedo.

      Entre todos vamos a elegir el **secreto oscuro** del grupo: un asesinato, un complot, un robo o un golpe que salió mal. Todos tienen algo que ver.
    `,
  },

  // La premisa. Se ve en el inicio hasta que se cargue la primera sesión.
  resumen: `
    [[Elturel]], la ciudad santa, ya no está. Los refugiados que llegan a [[Puerta de Baldur]] cuentan todos lo mismo: donde se levantaba la capital de Elturgard solo queda un cráter. Nadie sabe quién lo hizo, ni cómo.

    El gran duque [[Ulder Ravengard]] estaba ahí, en visita diplomática. Sin él, [[El Puño Ardiente]] perdió a su líder y cerró las puertas de la ciudad. No entra ni sale nadie.

    Adentro crecen el miedo, los rumores y los asesinatos. A ustedes los acaban de reclutar para ayudar a defender la ciudad, y no era un pedido.
  `,

  misiones: [
    { nombre: "Presentarse ante el capitán Zodge", estado: "Activa", detalle: "Espera en la [[Puerta del Basilisco]]. Es alto, de pelo negro y largo, y lleva un parche en el ojo." },
  ],

  mundo: {
    historia: `
      Es el año **1492 CV** en la Costa de la Espada.

      ## Una ciudad de oportunidades
      [[Puerta de Baldur]] nació como un puerto tranquilo. Se hizo rica gracias a Balduran, un héroe que volvió del mar cargado de tesoros y pagó su primera muralla. Hoy viven ahí unas 125.000 personas, y se dice que todo tiene precio: la mercadería, los secretos y también las vidas.

      ## Una ciudad santa
      Río arriba estaba [[Elturel]], ordenada y devota, bajo la luz del **Compañero**, un segundo sol que brillaba en su cielo. Las dos ciudades se llevaron mal durante generaciones, por el comercio del río y por su forma de ver la fe. Nunca llegaron a la guerra.

      ## Cómo se vive en Puerta de Baldur
      - Manda el **Consejo de los Cuatro**, formado por cuatro duques. Los asesora el Parlamento de los Pares, casi todo de familias ricas.
      - Los ricos son los **patricios**. Al anochecer, solo ellos y quienes tengan permiso pueden quedarse en la [[Alta Ciudad]].
      - La gente común se protege en **cofradías**, por oficio o por barrio. Tres golpes suaves y uno fuerte en una puerta son un pedido de refugio.
      - No se permiten animales más grandes que un pavo real. Por eso se crían pavos reales enormes.
      - Una linterna **verde** encendida quiere decir que el local está abierto.
      - Se puede adorar a cualquier dios, mientras no se moleste a nadie importante.
    `,
    mapa: "img/campanas/descenso_al_averno/mapas/puerta_de_baldur.png",
    
    lugares: [
      { nombre: "Puerta de Baldur",
        tipo: "Ciudad portuaria",
        texto: "Puerto de comerciantes, piratas y buscavidas sobre el río Chionthar. Le dicen la Ciudad de la Sangre. Se divide en la [[Alta Ciudad]], la [[Baja Ciudad]] y la [[Ciudad Exterior]].",
        imagen: "img/campanas/descenso_al_averno/lugares/puerta_de_baldur.png",
      },
      { nombre: "Alta Ciudad",
        tipo: "Distrito",
        texto: "El barrio de los patricios, dentro de la muralla original: mansiones, templos y el gobierno. La patrulla [[La Guardia]].",
        // imagen: "",
      },
      { nombre: "Baja Ciudad",
        tipo: "Distrito",
        texto: "Calles empinadas y llenas de niebla alrededor del puerto. Acá viven y trabajan los plebeyos, y el orden lo pone [[El Puño Ardiente]].",
        // imagen: "",
      },
      { nombre: "Ciudad Exterior",
        tipo: "Distrito",
        texto: "Los barrios que crecieron fuera de la muralla, con gente y costumbres de todo Faerûn. Es la zona más pobre, y donde ahora se amontonan los refugiados.",
        // imagen: "",
      },
      { nombre: "Puerta del Basilisco",
        tipo: "Portón del este",
        texto: "Lleva ese nombre por las estatuas que la decoran. Está cerrada, y de los dos lados hay gente furiosa.",
        // imagen: "",
      },
      { nombre: "El Ancho",
        tipo: "Mercado",
        texto: "La plaza más grande de la [[Alta Ciudad]]. De día se vende de todo. De noche queda desierta.",
        // imagen: "",
      },
      { nombre: "La Canción Élfica",
        tipo: "Taberna",
        texto: "Una de las más populares de la ciudad. Cada tanto, una voz élfica sin cuerpo canta algo tan triste que hace llorar a los clientes más duros. Nadie sabe de quién es.",
        // imagen: "",
      },
      { nombre: "Torre del Mar de Balduran",
        tipo: "Fortaleza",
        texto: "El cuartel general de [[El Puño Ardiente]], sobre un islote en el puerto.",
        // imagen: "",
      },
      { nombre: "Gran Casa de las Maravillas",
        tipo: "Templo de Gond",
        texto: "Mitad templo y mitad taller, dedicado al dios de los inventos. No todo lo que sale de ahí funciona.",
        // imagen: "",
      },
      { nombre: "Santuario del Sufrimiento",
        tipo: "Templo de Ilmater",
        texto: "Un lugar humilde de la [[Baja Ciudad]] que da comida y unas monedas a quien no tiene nada.",
        // imagen: "",
      },
      { nombre: "Elturel",
        tipo: "Ciudad desaparecida",
        texto: "La capital de Elturgard, río arriba. Una ciudad de fe, orden y caballeros. Según los refugiados, solo queda un cráter.",
        // imagen: "",
      },
      { nombre: "Candlekeep",
        tipo: "Biblioteca fortificada",
        texto: "Al sur, sobre la costa. Guarda una colección inmensa de saberes. Para entrar hay que entregar un libro que los monjes no tengan.",
        // imagen: "",
      },
    ],
    
    facciones: [
      { nombre: "El Puño Ardiente",
        tipo: "Ejército mercenario",
        texto: "Mantiene el orden en [[Puerta de Baldur]], casi siempre a los golpes. Acepta a cualquiera que sepa obedecer, y muchas veces también acepta sobornos. Desde que falta [[Ulder Ravengard]], cada capitán hace lo que quiere.",
        imagen: "img/campanas/descenso_al_averno/facciones/puno_ardiente.png",
      },
      { nombre: "La Guardia",
        tipo: "Guardia de la Alta Ciudad",
        texto: "Pagada por los patricios para cuidar a los patricios.",
        // imagen: "",
      },
      { nombre: "El Gremio",
        tipo: "Crimen organizado",
        texto: "Contrabando, robos, extorsión y juego. Cada barrio tiene su capo, y conviene saber quién es.",
        // imagen: "",
      },
      { nombre: "Los Tres Muertos",
        tipo: "Culto",
        texto: "Perdición, Bhaal y Myrkul: tiranía, asesinato y muerte. Sus seguidores están mal vistos, y su nombre se dice en voz baja.",
        // imagen: "",
      },
      { nombre: "Caballeros de Elturgard",
        tipo: "Orden de paladines",
        texto: "Defendían [[Elturel]]. Los pocos que no estaban en la ciudad sospechan de [[Puerta de Baldur]], y [[El Puño Ardiente]] los arresta apenas los ve.",
        // imagen: "",
      },
    ],
  },

  npcs: [
    { nombre: "Ulder Ravengard", 
      tipo: "Gran duque, desaparecido", 
      texto: "Líder de [[El Puño Ardiente]] y la figura más poderosa de [[Puerta de Baldur]]. Tiene fama de honesto, algo raro en esta ciudad. Viajó a [[Elturel]] en misión diplomática y no se sabe más de él.",
      imagen: "img/campanas/descenso_al_averno/npcs/ulder.png"
    },
    { nombre: "Capitán Zodge",
      tipo: "Capitán del Puño Ardiente",
      texto: "Un veterano tuerto, directo y de mano pesada. Está a cargo de la [[Puerta del Basilisco]], y ustedes tienen que presentarse ante él.",
      imagen: "img/campanas/descenso_al_averno/npcs/zodge.png"
    },
    { nombre: "Thalamra Vanthampur",
      tipo: "Duquesa",
      texto: "Empezó trabajando en las alcantarillas y llegó al Consejo de los Cuatro. Habla poco, y cuando habla, muerde.",
      imagen: "img/campanas/descenso_al_averno/npcs/thalamra.png",
    },
    { nombre: "Dillard Portyr",
      tipo: "Duque",
      texto: "Un hombre de negocios retirado. Escucha con amabilidad, promete ocuparse y después no hace nada.",
      imagen: "img/campanas/descenso_al_averno/npcs/dillard_portyr.png",
    },
    { nombre: "Belynne Stelmane",
      tipo: "Duquesa",
      texto: "Fue una política formidable. Hace poco sufrió una convulsión, y desde entonces habla con dificultad.",
      imagen: "img/campanas/descenso_al_averno/npcs/belynne.png",
    },
    { nombre: "Keene Nueve Dedos",
      tipo: "Líder del Gremio",
      texto: "Una mujer de aspecto tan común que nadie recuerda su cara. Pragmática, temida y respetada.",
      imagen: "img/campanas/descenso_al_averno/npcs/keene.png",
    },
  ],
});
