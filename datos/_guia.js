/* ============================================================================
   GUÍA DE UNA CAMPAÑA: todo lo que se puede cargar, con un ejemplo de cada cosa.

   CÓMO USARLA
   - No se edita para jugar: se copia de acá lo que haga falta y se pega en el archivo
     de la campaña (por ejemplo datos/ort.js), en el mismo lugar.
   - Para verla funcionando en la página, agregá "_guia" a la lista de datos/lista.js.
     Cuando termines, sacala.

   REGLAS
   - Lo único obligatorio es el nombre. Lo que no se escribe, no aparece:
     si no hay facciones, no hay título "Facciones"; si no hay nada en mundo, no hay solapa "Mundo".
   - Cada dato termina con coma. Cada bloque { } de una lista, también.
   - Texto corto entre comillas "así". Texto largo entre comillas invertidas `así`.
   - Todo lo que se escribe es público, comentarios incluidos. Nada de secretos de la trama.

   FORMATO EN LOS TEXTOS LARGOS
     Línea en blanco            párrafo nuevo
     ## Título                  subtítulo
     **negrita**  *itálica*
     - algo                     lista
     [[Puerto Bruma]]           enlace a un personaje, NPC, lugar o facción (igual que su nombre)
     [[Marea Tresdedos|Marea]]  el mismo enlace, mostrando otro texto
     ![descripción](img/campanas/mi_campana/lugares/foto.png)   imagen dentro del texto

   IMÁGENES
     Van en img/campanas/<nombre del archivo de la campaña>/ y adentro:
     personajes, npcs, lugares, facciones, mapas
     Nombres en minúscula, sin espacios, tildes ni ñ.
   ============================================================================ */

agregarCampana({

  // ---------- PORTADA Y ENCABEZADO ----------
  nombre: "Guía de campaña",                  // obligatorio
  bajada: "Una frase que presente la campaña.",
  estado: "En curso",                         // texto libre: "En pausa", "Terminada"...
  color: "#7a4bab",                           // tapa del tomo y encabezado. Siempre # y 6 caracteres
  emblema: "torre",                           // torre, luna, espada o llama
  // portada: "img/campanas/mi_campana/tapa.png",   // imagen de tapa, en lugar del emblema


  // ---------- INICIO ----------
  proximaSesion: {
    fecha: "2027-01-15",                      // año-mes-día. También sirve un texto: "A confirmar"
    nota: "A las 20, en lo de Johi. Traer snacks.",
  },


  // ---------- SESIONES: "La historia hasta ahora" ----------
  resumen: `
    El resumen de toda la campaña, en dos o tres párrafos, para quien faltó o se suma tarde.

    El grupo se conoció en [[Puerto Bruma]] y aceptó un encargo de [[Marea Tresdedos]].
  `,


  // ---------- PERSONAJES DE LOS JUGADORES ----------
  personajes: [
    { // Completo, con todos los datos posibles
      nombre: "Ilda Ramaseca",
      jugador: "Nombre de quien juega",
      especie: "Humana",
      clase: "Guerrera",
      nivel: 1,
      origen: "Soldada",
      alineamiento: "Neutral buena",
      frase: "Una frase que diga siempre.",
      // imagen: "img/campanas/mi_campana/personajes/ilda.png",
      // encuadre: { x: 50, y: 15, zoom: 1 },  // ver la explicación en NPCS

      vida: 12,                               // la máxima
      ca: 18,
      velocidad: "9 m",

      // Con atributos (los seis) y nivel se calculan solos: modificadores, bono de competencia,
      // iniciativa, percepción pasiva, salvaciones y habilidades.
      atributos: { FUE: 16, DES: 12, CON: 14, INT: 10, SAB: 11, CAR: 13 },
      salvaciones: ["FUE", "CON"],            // en las que es competente
      habilidades: ["Atletismo", "Percepción"], // en las que es competente
      pericias: ["Intimidación"],             // las que suman el doble de competencia
      // Habilidades: Acrobacias, Arcanos, Atletismo, Engaño, Historia, Interpretación, Intimidación,
      // Investigación, Juego de manos, Medicina, Naturaleza, Percepción, Perspicacia, Persuasión,
      // Religión, Sigilo, Supervivencia, Trato con animales

      // Solo si un rasgo u objeto cambia la cuenta, el número final a mano:
      // iniciativa: 5,
      // percepcionPasiva: 17,
      // competencia: 3,

      ataques: [
        { nombre: "Espada larga", bono: 5, dano: "1d8+3 cortante" },   // "dano" va sin ñ
        { nombre: "Conjuro con salvación", dano: "2d8 sónico" },       // sin bono, queda vacío
      ],
      rasgos: [
        { nombre: "Nombre del rasgo", texto: "Qué hace, en una o dos líneas." },
      ],
      inventario: ["Espada larga", "Escudo", "Una carta sin abrir"],
      otras: ["Idiomas: Común, Enano", "Armaduras: todas"],            // idiomas y otras competencias
      condiciones: ["Envenenada"],
      trasfondo: `
        De dónde viene, qué busca y qué dejó atrás.
      `,
      notas: `
        Cualquier otra cosa que quieras mostrar en la hoja.
      `,
    },
    { // Mínimo, para cuando todavía no está la hoja
      nombre: "Teo",
      jugador: "Nombre de quien juega",
      especie: "Mediano",
      clase: "Pícaro",
      nivel: 1,
    },
  ],


  // ---------- SESIONES ----------
  // De la más vieja a la más nueva. El número se pone solo y la última sale en el inicio.
  // Los [[enlaces]] arman solos el recuadro "En esta sesión" y el "Aparece en" de cada ficha.
  sesiones: [
    {
      titulo: "Niebla en el muelle",
      fecha: "2027-01-08",
      resumen: "Dos líneas con lo más importante. [[Ilda Ramaseca|Ilda]] encontró la carta.",
      texto: `
        El relato completo. [[Ilda Ramaseca|Ilda]] y [[Teo]] llegaron a [[Puerto Bruma]] de noche.

        ## Un subtítulo
        Ahí los esperaba [[Marea Tresdedos]], con malas noticias de [[Los Faroleros]].

        - Lo que consiguieron
        - Lo que quedó pendiente
      `,
    },
  ],


  // ---------- MISIONES ----------
  // estado: "Activa", "Completada" o "Fallida". Las activas también salen en el inicio.
  misiones: [
    { nombre: "Encontrar el faro", estado: "Activa", detalle: "Qué hay que hacer y quién lo pidió." },
    { nombre: "Entregar la carta", estado: "Completada", detalle: "Cómo se resolvió." },
    { nombre: "Salvar el barco", estado: "Fallida", detalle: "Qué pasó." },
  ],


  // ---------- NPCS ----------
  // Cada uno es una tarjeta. Al elegirla se abre un recuadro con el texto y la imagen entera.
  npcs: [
    {
      nombre: "Marea Tresdedos",
      tipo: "Capitana retirada",
      texto: `
        Lo que el grupo sabe de ella, nada más.
      `,
      // imagen: "img/campanas/mi_campana/npcs/marea.png",

      // Qué parte de la imagen se ve en la tarjeta (el recuadro la muestra entera):
      //   x: 0 izquierda, 50 centro, 100 derecha
      //   y: 0 arriba, 50 centro, 100 abajo
      //   zoom: 1 normal, 2 el doble de cerca. Sirve para acercarse a la cara en dibujos de cuerpo entero
      // encuadre: { x: 50, y: 10, zoom: 1.8 },
    },
  ],


  // ---------- MUNDO ----------
  mundo: {
    historia: `
      Lo que cualquier habitante sabría: cómo empezó, qué lo cambió y cómo está hoy.
    `,
    // mapa: "img/campanas/mi_campana/mapas/mapa.png",

    // Lugares y facciones funcionan igual que los NPCs: aceptan imagen y encuadre.
    lugares: [
      { nombre: "Puerto Bruma", tipo: "Ciudad", texto: "Cómo es y por qué importa." },
    ],
    facciones: [
      { nombre: "Los Faroleros", tipo: "Gremio", texto: "Qué quieren y con quién se llevan mal." },
    ],
  },


  // ---------- EXTRAS ----------
  reglas: [
    { nombre: "Pociones rápidas", texto: "Tomar una poción cuesta una acción adicional." },
  ],
});
