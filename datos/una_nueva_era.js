agregarCampana({
  nombre: "Una Nueva Era",
  bajada: "Una manada de lobos, una recompensa demasiado buena y una secta que juega con la vida.",
  estado: "En curso",
  color: "#38165e",      // color de la tapa y del encabezado
  emblema: "luna",       // torre, luna, espada o llama

  // La historia hasta ahora, para quien faltó o se suma tarde.
  resumen: `
    La [[Agencia de Iniciativas Heroicas]] reunió a un grupo de aventureros novatos y les dio una primera misión que parecía sencilla: librar a [[Welton]] de una manada de lobos por 800 monedas de oro. Los lobos resultaron ser inteligentes. Los había transformado [[El Ojo Brillante]], una secta que experimenta con seres vivos. El grupo consiguió que el pueblo y la manada de [[Bolt]] firmaran un pacto.

    Después ayudaron a [[Finethir Shinebright]], un mago convertido en oveja por su aprendiz, [[Ahmed Noke]]. Al devolverlo a su forma supieron que la secta podría estar detrás de dos males más: las desapariciones en [[Orlumbraal]] y la plaga de [[Yanavalsia]].

    Tras un largo viaje entraron a la ciudad en cuarentena. Nadie sabe cómo se contagia la peste ni cómo curarla, y alguien que firma como [[Un Cuervo Cordial]] ya sabe dónde duermen.
  `,

  personajes: [
    { // Gwaendur
      nombre: "Gwaendur",
      jugador: "Santi",
      especie: "Semielfo",
      clase: "Brujo",
      nivel: 4,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/gwendy.png",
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
    { // Zafira
      nombre: "Zafira",
      jugador: "Cathy",
      especie: "Genasí de fuego",
      clase: "Exploradora",
      nivel: 1,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/zafira.jpeg",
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
    { // Aelissa
      nombre: "Aelissa",
      jugador: "Johi",
      especie: "Aasimar",
      clase: "Monje",
      nivel: 4,
      origen: "Noble",
      alineamiento: "Neutral Buena",
      imagen: "img/campanas/una_nueva_era/personajes/aelissa.jpeg",
      frase: "Basta Gwendy.",

      vida: 35,
      ca: 16,
      velocidad: "40",

      atributos: { FUE: 12, DES: 17, CON: 16, INT: 10, SAB: 16, CAR: 14 },
      salvaciones: ["FUE", "DES"],
      habilidades: ["Acrobacias", "Historia", "Interpretación", "Persuasión", "Sigilo"],

      ataques: [
        { nombre: "Desarmada", bono: 5, dano: "1d4+5 contundente" },
        { nombre: "Dardos", bono: 5, dano: "1d4+5 perforante" },
        { nombre: "Bastón", bono: 5, dano: "1d6+5 contundente (V)" },
      ],

      rasgos: [
        // Aasimar
        { nombre: "Rasgo celestial", texto: "Ojos luminosos." },
        { nombre: "Resistencia celestial", texto: "Resistencia al daño necrótico y al radiante." },
        { nombre: "Visión en la oscuridad", texto: "60 pies (18 m)." },
        { nombre: "Manos curativas", texto: "Acción: toca a una criatura y le cura 2d4 PG. Una vez por descanso largo." },
        { nombre: "Portador de luz", texto: "Conoce el truco Luz, con Carisma: CD 12, bono +4. Al tocar un objeto de hasta 10 pies, da luz brillante en 20 pies y tenue en otros 20 durante 1 hora. Si lo lleva una criatura hostil, puede evitarlo con una salvación de DES." },
        { nombre: "Revelación celestial: Alma radiante", texto: "Acción adicional, dura 1 minuto: vuela a 40 pies y suma +4 de daño radiante. Una vez por descanso largo." },

        // Noble
        { nombre: "Posición de privilegio", texto: "Es bienvenida en la alta sociedad, la gente común intenta complacerla y puede conseguir audiencia con un noble local." },

        // Monje
        { nombre: "Defensa sin armadura", texto: "Sin armadura ni escudo, su CA es 10 + DES + SAB." },
        { nombre: "Artes marciales", texto: `
          Sin armadura ni escudo, y desarmada o con armas de monje:

          - Puede usar DES en lugar de FUE para atacar y dañar.
          - Puede usar 1d4 como dado de daño.
          - Si usa la acción de Ataque, suma un ataque desarmado como acción adicional.
        ` },
        { nombre: "Movimiento sin armadura", texto: "+10 pies (3 m) de velocidad sin armadura ni escudo." },
        { nombre: "Ki", texto: `
          4 puntos, CD 13. Se recuperan con un descanso corto o largo, con 30 minutos de meditación. Puede gastar 1 punto en:

          - **Ráfaga de golpes:** tras la acción de Ataque, dos ataques desarmados como acción adicional.
          - **Defensa paciente:** Esquivar como acción adicional.
          - **Andar del viento:** Retirada o Carrera como acción adicional, y duplica su salto ese turno.
        ` },
        { nombre: "Desviar proyectiles", texto: "Reacción: reduce el daño de un ataque a distancia en 1d10 + DES + nivel. Si lo baja a 0, puede atrapar el proyectil y, por 1 punto de ki, devolverlo como ataque." },
        { nombre: "Caída lenta", texto: "Reacción: reduce el daño por caída en 20 (nivel x 5)." },
        { nombre: "Camino del maestro borracho: Técnica ebria", texto: "Al usar Ráfaga de golpes, también obtiene el beneficio de Retirada y +10 pies de velocidad ese turno." },

        // Dote y otros
        { nombre: "Centinela", texto: `
          - Si acierta un ataque de oportunidad, la velocidad del objetivo baja a 0 ese turno.
          - Puede hacer ataques de oportunidad aunque usen Retirada.
          - Reacción: ataca a una criatura cercana que ataque a otro.
        ` },
        { nombre: "Miedo", texto: "Le tiene fobia a los ciempiés." },
      ],

      inventario: [" "],
      otras: [
        "Armas: Armas simples, espadas cortas", 
        "Armaduras: Ninguna", 
        "Herramientas: Baraja de cartas, Flauta, Suministros cerveceros", 
        "Idiomas: Común, Celestial, Élfico"
      ],
      trasfondo: ``,
    },
    { // Shaila
      nombre: "Shaila",
      jugador: "Mili",
      especie: "Raza",
      clase: "Druida",
      nivel: 4,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/shaila.png",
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
    { // Thorfinn
      nombre: "Thorfinn",
      jugador: "Nico",
      especie: "Tabaxi",
      clase: "Guerrero",
      nivel: 4,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/thorfinn.png",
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
    { // Liraeth
      nombre: "Liraeth",
      jugador: "Male",
      especie: "Shadar-Kai",
      clase: "Pícara",
      nivel: 4,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/liraeth.png",
      frase: "Lo voy a robar.",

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
    { // Askael
      nombre: "Askael",
      jugador: "Oli",
      especie: "Shadar-Kai",
      clase: "Hechicera",
      nivel: 4,
      origen: "Trasfondo",
      alineamiento: "Alineamiento",
      imagen: "img/campanas/una_nueva_era/personajes/askael.png",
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
    
  ],

  sesiones: [
    {
      titulo: "Los lobos de Welton",
      resumen: "La primera misión de la Agencia empieza con una emboscada y con un descubrimiento: los lobos hablan.",
      texto: `
        La [[Agencia de Iniciativas Heroicas]] convocó a un grupo de desconocidos y les encargó algo sencillo: terminar con la manada de lobos que acosaba a [[Welton]], por **800 monedas de oro**.

        ## La emboscada
        Cerca del pueblo, **diez lobos** atacaron a dos pastores y su rebaño. El grupo los derrotó y dejó con vida a cinco. Uno de ellos, [[Argos]], hablaba común. Contó que cazaban por supervivencia, que los del «ojo brillante» les habían dado la libertad y que sus líderes eran [[Flame]] y [[Bolt]].

        Lo mandaron a buscarlos para negociar. Como no volvía, curaron a otro lobo y le dieron un mensaje: se verían al día siguiente, al mediodía.

        ## El Cayado del Pastor
        En la posada del pueblo los recibió [[Leanor]], que los llevó a la reunión del consejo. Los atendió [[Tillus Merrion]], de mal humor hasta que supo quiénes eran. Ahí escucharon de robos dentro de graneros cerrados, voces que pedían ayuda en el bosque y granjas abandonadas.

        En una habitación del piso de arriba encontraron a [[Willen Featherock]], malherido desde la cacería fallida. Juraba que los lobos discutían si comérselo o no. [[Aelissa]] logró consolarlo un poco.
      `,
    },
    {
      titulo: "El pacto",
      resumen: "En el bosque, los líderes de la manada se enfrentan entre sí. [[Welton]] firma un acuerdo con [[Bolt]].",
      texto: `
        A la mañana se sumó [[Gwaendur]], enviado por la Agencia como refuerzo. Juntos visitaron al [[Padre Merrikson]], que les habló de su hermano [[Alexi]], el mago del pueblo: había notado algo raro en los lobos y después desapareció.

        ## El oso-búho
        [[Argos]] los guió por el bosque. En el camino los atacó un oso-búho herido, con cortes cosidos y placas de metal bajo las plumas. Era **Hierro Infernal**, de los Nueve Infiernos.

        ## Flame y Bolt
        Los líderes eran lobos grandes como osos: uno envuelto en fuego y el otro en electricidad. Cuando [[Zafira]] propuso un acuerdo, [[Bolt]] aceptó y [[Flame]] lo acusó de traidor. En la pelea, Bolt mató a Flame.

        En la [[Cueva de los lobos]], las paredes contaban su historia: figuras encapuchadas que experimentaban con la manada, y el símbolo de un sol con un ojo adentro. Bolt recordó a un hombre que enfrentó a los de [[El Ojo Brillante]]. Hubo un estallido de luz y no quedó nadie. Podría haber sido Alexi.

        ## La firma
        El consejo de [[Welton]] votó a favor del pacto: ofrendas de ovejas y las tierras del oeste, a cambio de paz y protección. [[Tillus Merrion]] se fue furioso, y [[Aelissa]] salió a decirle que empezaba **una nueva era**. Bolt firmó con la pata y le regaló a Zafira una escama multicolor que se le fundió en la mano.
      `,
    },
    {
      titulo: "La oveja que hablaba",
      resumen: "Una oveja con un pergamino en la boca resulta ser [[Finethir Shinebright]], y necesita su varita.",
      texto: `
        A la salida de la posada, una oveja se le acercó a [[Shaila]] con un pergamino en la boca. Al leerlo, los balidos se volvieron palabras: era [[Finethir Shinebright]], el mago que vivía al norte de [[Welton]].

        ## Guz
        No hubo tiempo para más. Un semiorco enorme, [[Guz]], llegó a reclamar la oveja para «el maestro Noke», con tres lobos de collares de hierro y un oso encapuchado. [[Gwaendur]] y [[Askael]] lo despistaron con la ilusión de una oveja a la fuga.

        ## La historia de Finethir
        Escondidos en la oficina de [[Tillus Merrion]], Finethir contó que hacía dos años su aprendiz, [[Ahmed Noke]], lo había transformado y se había quedado con su casa. Admitió, a medias, que lo trataba mal.

        También conocía a [[El Ojo Brillante]]: alquimia extrema, magia «antinatural», desapariciones en el este y una plaga en [[Yanavalsia]].

        ## La casa del mago
        El grupo fue en sigilo hasta la [[Casa de Finethir]], hecha de robles vivos. Askael tomó la forma de Guz y engañó al oso de guardia. Gwaendur descubrió que los collares controlaban a los animales. Arriba esperaban tres monos con espadones.
      `,
    },
    {
      titulo: "La varita de Noke",
      resumen: "Combate contra [[Ahmed Noke]], sus monos guardianes y un dragón nacido de un árbol.",
      texto: `
        [[Thorfinn]], [[Zafira]], [[Askael]], [[Liraeth]] y [[Shaila]] atacaron la [[Casa de Finethir]].

        Vencieron a los tres monos y rompieron el collar del oso, que se puso de su lado. [[Ahmed Noke]] usó la varita para convertir un árbol en **dragón**, y cuando vio que perdía intentó escapar con un hechizo de velocidad. Thorfinn y el oso lo alcanzaron, y fue el oso quien lo mató.

        Recuperaron la varita. Noke llevaba además un cuadernito de cuero, cerrado con magia.
      `,
    },
    {
      titulo: "Finethir vuelve a ser Finethir",
      resumen: "El oso tiene nombre y una familia que lo espera. [[Askael]] se arriesga con la varita.",
      texto: `
        En la casa encontraron estudios de transmutación, dos disfraces de mago y una carta que [[Finethir Shinebright|Finethir]] nunca le había enviado a [[Alexi]]. Hablaba de las desapariciones en el este y de la plaga de [[Yanavalsia]].

        ## Bill
        [[Gwaendur]] se entendió con el oso a fuerza de garras: una para sí, dos para no. Así supieron que no era un animal, sino un mercenario al servicio de [[Ahmed Noke|Noke]], que en un ataque de locura había transformado a todos sus hombres. Con la ayuda de [[Shaila]] les contó el resto: se llama [[Bill]], es de Forkbys y tiene esposa, una hija y un hijo. Terminó llorando.

        ## La varita
        Finethir advirtió que Noke había modificado la varita y que era inestable. Igual quería que la usaran con él. [[Askael]] aceptó el riesgo. El primer intento no hizo nada y el segundo le devolvió su forma de elfo. Askael le recordó que tuvo mucho poder en las manos y eligió usarlo para el bien.

        Finethir prometió ayudar a los demás transformados, pero antes había que ocuparse de [[Guz]].
      `,
    },
    {
      titulo: "En busca de Guz",
      resumen: "[[Askael]] se hace pasar por Noke, hay persecución y los demás mercenarios cuentan su historia.",
      texto: `
        En [[Welton]], [[Guz]] reconoció al grupo y preguntó por la oveja. [[Thorfinn]] le dijo que se la habían comido. Entonces apareció [[Askael]] con la forma de [[Ahmed Noke|Noke]] y lo mandó a buscarla al bosque.

        Hubo discusión, persecución y combate. Guz perdió, y [[Aelissa]] lo estabilizó.

        ## Los mercenarios
        [[Shaila]] habló con los animales. La osa se llama Angélica y es compañera de [[Bill]]. Los lobos son Dante, Donovan y Winston. Con los collares puestos eran conscientes, pero no controlaban lo que hacían.

        Angélica contó que Guz no los maltrataba, aunque tampoco los liberó. Ellos estaban por la plata, y él era leal a Noke.
      `,
    },
    {
      titulo: "Quimeras",
      resumen: "Guz recuerda una palabra que Noke repetía, y el cuaderno cerrado reacciona al escucharla.",
      texto: `
        En la [[Casa de Finethir]], [[Gwaendur]] convenció a [[Guz]] de que todo había sido una prueba de [[Ahmed Noke|Noke]] y que ellos eran sus aprendices. Guz no recuerda nada anterior al bosque donde Noke lo encontró, hace tres años. Sí recordaba que su maestro hablaba solo y repetía mucho una palabra: **quimeras**.

        Cuando Gwaendur la dijo frente al cuaderno de Noke, el cuaderno reaccionó, pero no llegó a abrirse.

        ## Lo que sabe Finethir
        [[Finethir Shinebright|Finethir]] confirmó que [[El Ojo Brillante]] trabaja con quimeras, y que con [[Alexi]] lo creían ligado a las desapariciones de campesinos y soldados en [[Orlumbraal]]. Sobre la plaga de [[Yanavalsia]] sabía poco: era dolorosa, repentina y más urgente que todo lo demás.

        El grupo no terminaba de confiar en él. Le dejaron una carta a [[Bill]] para que se la llevara al [[Padre Merrikson]] si notaba algo raro.
      `,
    },
    {
      titulo: "El camino a Yanavalsia",
      resumen: "Un mes de provisiones, una yegua llamada Medianoche, un bardo que habla en verso y demasiados ciempiés.",
      texto: `
        El grupo se despidió de [[Welton]] y partió hacia [[Yanavalsia]] en un carruaje tirado por la yegua **Medianoche**.

        ## Brandwick
        Al quinto día encontraron a [[Brandwick]], un elfo que tocaba el laúd al costado del camino. Pidió viajar con ellos y se lanzó sobre las provisiones. [[Aelissa]] notó que la había hechizado para caerle bien. Intentaron atraparlo y los esquivó a todos sin dejar de tocar.

        A los cuatro días desapareció. Dejó una nota con perfume cítrico: «Fue un gusto conocerlos. Nos vemos más adelante».

        ## Ciempiés gigantes
        Al día siguiente los atacaron ciempiés gigantes. Max, el dragón de [[Zafira]], se comió uno de entrada. Se llevaron veneno en frascos y flechas envenenadas.

        El día quince durmieron en una aldea de medianos que no sabía nada de la peste. Les confiaron una carta para Yanavalsia que avisaba de los ciempiés.
      `,
    },
    {
      titulo: "Los cuervos",
      resumen: "Una pelea en el camino, y las alas de [[Aelissa]].",
      texto: `
        En el viaje, el grupo peleó contra los cuervos y dejó ir a uno. En ese combate, a [[Aelissa]] le aparecieron alas por primera vez.
      `,
    },
    {
      titulo: "Fugitivo",
      resumen: "Frente a la empalizada de [[Yanavalsia]], el grupo ayuda a escapar a [[Walter Black]] y captura a dos guardias.",
      texto: `
        Acampados cerca de [[Yanavalsia]], hubo discusiones y confidencias: de dónde salió Max, por qué [[Thorfinn]] no es una mascota y qué podrían ser las alas de [[Aelissa]].

        ## Walter
        De noche vieron a dos guardias perseguir a alguien por el bosque. Era [[Walter Black]], un carpintero que había saltado la empalizada. Mientras tosía sangre, les contó que hay una peste, que no se puede salir y que los guardias no dan explicaciones. Mencionó al [[Capitán Isembor]], a la sacerdotisa [[Ilsen]] y un nombre en susurros: **Talona**.

        Le dieron comida para diez días. Él les ofreció su casa.

        ## Los guardias
        El grupo capturó a sus perseguidores, [[Gideon]] y [[Leoboril]], y los interrogó. Los clérigos los protegen con magia una vez por día. A los desertores los suelen ejecutar. Entrar cuesta 10 po.

        Gideon lloraba de miedo y Leoboril se burlaba: «héroes de mentira». Los curaron y pagaron 175 po por su silencio.
      `,
    },
    {
      titulo: "Entrada a Yanavalsia",
      fecha: "21 de febrero",
      resumen: "Una decisión que divide al grupo, y los primeros pasos por una ciudad en silencio.",
      texto: `
        [[Gwaendur]] dijo que necesitaba meditar y siguió en secreto a los dos guardias. Intentó transformar a [[Leoboril]] con la varita, que falló y **estalló**. Después lo mató.

        El resto llegó al oír la explosión. [[Shaila]] enterró el cuerpo y [[Gideon]] huyó. [[Aelissa]] golpeó a Gwaendur y discutieron largo rato: él sostuvo que había reducido el riesgo para todos. Al final, ella se disculpó por el golpe y lo curó.

        ## Puertas adentro
        Al día siguiente entraron a [[Yanavalsia]] como enviados de la [[Agencia de Iniciativas Heroicas|Agencia]]. Afuera, las carpas de los refugiados. Adentro, casas marcadas con tinta, poca gente y un olor metálico constante.

        En el viejo mercado sonaba un arpa y el aire olía a cítricos. Era [[Brandwick]], recitando versos sobre un mal que roe en silencio y sobre luces que no siempre sanan.

        ## El templo de Pelor
        De los tres templos del distrito sagrado, los de Tyr y Selûne estaban cerrados. El [[Templo de Pelor]] funcionaba como hospital. La sacerdotisa les explicó que la plaga empezó hace dos años, que no tiene cura y que no parece contagiarse por contacto. Se rumorea que hay clérigos de Talona escondidos en la ciudad.
      `,
    },
    {
      titulo: "La casa del carpintero",
      fecha: "22 de marzo",
      resumen: "La casa de [[Walter Black|Walter]] guarda una habitación cerrada. A la mañana, alguien dejó una caja sobre la mesa.",
      texto: `
        En el [[Templo de Pelor]], [[Gwaendur]] no encontró magia en los enfermos, pero sí magia de protección en el ambiente. [[Shaila]] intentó curar a un paciente y no hubo ningún efecto. La sacerdotisa [[Calys]] les pidió que la próxima vez avisaran antes.

        ## El mendigo
        Un mendigo quiso robarles del carruaje y [[Thorfinn]] lo atrapó en cuatro patas. Gwaendur convenció a los guardias de soltarlo. A cambio, el hombre les habló de gente con cierto símbolo, repartida por toda la ciudad, y de las «manos grises», que podrían contactarlos. No quiso decir más: alguien los miraba.

        En la pared, [[Liraeth]] reconoció una marca en jerga de ladrones que apuntaba al distrito comercial. Olía fuerte a metal.

        ## La habitación cerrada
        Al caer el sol llegaron a la [[Casa de Walter]]: la puerta rota de una patada, todo saqueado y manchas de sangre. Encontraron cartas de su familia, preocupada por Walter, Hannah y Delva.

        Liraeth abrió la única puerta con llave. Era un cuarto con dibujos en las paredes y una nena en la cama, con las manos cruzadas sobre el pecho. Liraeth le dejó el caballito de madera a medio tallar que había en el taller.

        ## La caja
        A la mañana, [[Askael]], [[Zafira]] y [[Aelissa]] despertaron con un cansancio extraño. Shaila no detectó ninguna enfermedad.

        Nadie había forzado nada, pero la mesa de trabajo estaba limpia y tenía una caja encima. Adentro había una carta de [[Un Cuervo Cordial]] y un **dedo meñique** con un anillo de hierro. En la uña, una marca de ladrones: «bajo observación».

        El grupo salió a buscar al [[Capitán Isembor]].
      `,
    },
  ],

  misiones: [
    { nombre: "Los lobos de Welton", estado: "Completada", detalle: "El pueblo y la manada firmaron un pacto de paz." },
    { nombre: "Recuperar la varita de Finethir", estado: "Completada", detalle: "Finethir volvió a su forma. La varita terminó estallando." },
    { nombre: "La plaga de Yanavalsia", estado: "Activa", detalle: "Averiguar de dónde viene y cómo se cura. El próximo paso es hablar con el [[Capitán Isembor]]." },
    { nombre: "Tras El Ojo Brillante", estado: "Activa", detalle: "Descubrir qué busca la secta y si está detrás de la plaga y de las desapariciones en [[Orlumbraal]]." },
    { nombre: "El cuaderno de Noke", estado: "Activa", detalle: "Reaccionó a la palabra «quimeras», pero sigue cerrado." },
    { nombre: "Los mercenarios transformados", estado: "Activa", detalle: "[[Finethir Shinebright|Finethir]] prometió devolverles su forma." },
    { nombre: "La carta de los medianos", estado: "Activa", detalle: "Entregar en [[Yanavalsia]] el aviso sobre los ciempiés gigantes." },
  ],

  mundo: {
    mapa: "img/campanas/una_nueva_era/mapas/cont_hermanos.png",
   
    lugares: [
      { nombre: "Reino Teoston",
        tipo: "Reino",
        texto: "País que contiene a los pueblos [[Welton]], [[Orlumbraal]] y [[Yanavalsia]].",
        imagen: "img/campanas/una_nueva_era/lugares/teoston.png",
      },
      { nombre: "Welton",
        tipo: "Pueblo",
        texto: "Pueblo agrícola a orillas de un río lento, con casas de roble pintadas de blanco. Viven sobre todo humanos, con una minoría de medianos y algunos enanos. Su posada es El Cayado del Pastor.",
        imagen: "img/campanas/una_nueva_era/lugares/welton.png",
      },
      { nombre: "Cueva de los lobos",
        tipo: "Guarida",
        texto: "En el bosque al oeste de [[Welton]]. Ahí viven [[Bolt]] y su manada. En las paredes está pintada la historia de los experimentos.",
        // imagen: "",
      },
      { nombre: "Casa de Finethir",
        tipo: "Casa mágica",
        texto: "Al norte de [[Welton]]. Tres plataformas formadas por las ramas vivas de cuatro robles.",
        imagen: "img/campanas/una_nueva_era/lugares/casa_finethir.jpg", encuadre: { x: 50, y: 40, zoom: 1.2 },
      },
      { nombre: "Orlumbraal",
        tipo: "Al este del reino",
        texto: "Desde hace tiempo desaparecen campesinos y soldados. Nadie parece estar investigando.",
        // imagen: "",
      },
      { nombre: "Yanavalsia",
        tipo: "Ciudad en cuarentena",
        texto: "Cerrada por una empalizada desde que empezó la plaga. Se puede entrar, pero no salir. Tiene un distrito residencial, uno comercial, uno administrativo y uno sagrado. Afuera acampan refugiados y soldados.",
        // imagen: "",
      },
      { nombre: "Templo de Pelor",
        tipo: "Templo y hospital",
        texto: "En el distrito sagrado de [[Yanavalsia]]. Es el único templo abierto, y el salón principal está lleno de enfermos.",
        // imagen: "",
      },
      { nombre: "Casa de Walter",
        tipo: "Carpintería",
        texto: "En el distrito residencial de [[Yanavalsia]], con las ventanas tapiadas y una mesa de trabajo al frente. El grupo la usa como refugio.",
        // imagen: "",
      },
    ],
    facciones: [
      { nombre: "Agencia de Iniciativas Heroicas",
        tipo: "Gremio",
        texto: "«La Agencia» reúne aventureros novatos, los entrena y les consigue misiones y mentores. Tiene sedes en las ciudades grandes, como la capital, Liow.",
        // imagen: "",
      },
      { nombre: "El Ojo Brillante",
        tipo: "Secta",
        texto: "Practica una alquimia extrema con seres vivos y usa Hierro Infernal y runas infernales. Les dio inteligencia y poderes a los lobos. Se sospecha que tiene que ver con las desapariciones y con la plaga.",
        imagen: "img/campanas/una_nueva_era/facciones/ojo_brillante.jpg", encuadre: { x: 50, y: 50, zoom: 1.5 },
      },
    ],
  },

  npcs: [
    { nombre: "Finethir Shinebright",
      tipo: "Mago elfo",
      texto: "Pasó dos años convertido en oveja por su aprendiz. Es arrogante y se guarda información, pero desprecia a [[El Ojo Brillante]].",
      imagen: "img/campanas/una_nueva_era/npcs/finethir.jpg", encuadre: { x: 74, y: 13, zoom: 2.5 },
    },
    { nombre: "Ahmed Noke",
      tipo: "Aprendiz de Finethir",
      texto: "Traicionó a su maestro y le robó la casa y la varita. Se volvió cada vez más paranoico, hasta que transformó a sus propios mercenarios. Lo mató [[Bill]].",
      imagen: "img/campanas/una_nueva_era/npcs/noke.jpg", encuadre: { x: 50, y: 25, zoom: 1.2 },
    },
    { nombre: "Bolt", tipo: "Líder de la manada", texto: "Un lobo enorme, cargado de electricidad. Mató a [[Flame]] y firmó el pacto con [[Welton]].", imagen: "img/campanas/una_nueva_era/npcs/bolt.png"},
    { nombre: "Flame",
      tipo: "Líder de la manada",
      texto: "Un lobo envuelto en fuego que admiraba a [[El Ojo Brillante]]. Murió peleando con [[Bolt]].",
      imagen: "img/campanas/una_nueva_era/npcs/flame.png",
    },
    { nombre: "Argos",
      tipo: "Lobo de la manada",
      texto: "El primero que habló con el grupo. Los guió hasta sus líderes.",
      // imagen: "",
    },
    { nombre: "Guz",
      tipo: "Semiorco",
      texto: "Leal a [[Ahmed Noke|Noke]], que lo encontró perdido en el bosque hace tres años. No recuerda nada de antes. Quedó en lo de [[Finethir Shinebright|Finethir]].",
      imagen: "img/campanas/una_nueva_era/npcs/guz.png",
    },
    { nombre: "Bill",
      tipo: "Mercenario, hoy oso",
      texto: "De Forkbys, con esposa, una hija y un hijo. Sus compañeros Angélica, Dante, Donovan y Winston también esperan recuperar su forma.",
      imagen: "img/campanas/una_nueva_era/npcs/bill.png",
    },
    { nombre: "Padre Merrikson",
      tipo: "Sacerdote de Pelor",
      texto: "Integra el consejo de [[Welton]]. Es el hermano de [[Alexi]].",
      // imagen: "",
    },
    { nombre: "Alexi",
      tipo: "Mago de Welton",
      texto: "Protegía al pueblo aunque lo tomaran por loco. Investigaba a [[El Ojo Brillante]] con [[Finethir Shinebright|Finethir]]. Se cree que es quien enfrentó a la secta y desapareció en un estallido de luz.",
      // imagen: "",
    },
    { nombre: "Tillus Merrion",
      tipo: "Concejal mediano",
      texto: "Del gremio de los esquiladores. Se opuso al pacto con los lobos. Después prestó su oficina para esconder a una oveja.",
      imagen: "img/campanas/una_nueva_era/npcs/tillus.png",
    },
    { nombre: "Corel",
      tipo: "Concejal",
      texto: "Lleva casi cuarenta años trabajando en las colinas. Propuso votar el pacto y votó a favor.",
      // imagen: "",
    },
    { nombre: "Leanor",
      tipo: "Posadera",
      texto: "Dueña de El Cayado del Pastor, en [[Welton]].",
      // imagen: "",
    },
    { nombre: "Willen Featherock",
      tipo: "Pastor mediano",
      texto: "Sobrevivió a la cacería fallida de los lobos. Nadie le creía que los había oído hablar.",
      // imagen: "",
    },
    { nombre: "El Primer Cuervo",
      tipo: "Saqueador",
      texto: "Asalta al equipo en medio del camino y le perdonan la vida. Se va.",
      imagen: "img/campanas/una_nueva_era/npcs/primer_cuervo.png",
    },
    { nombre: "Brandwick",
      tipo: "Bardo elfo",
      texto: "Va adonde lo lleve el viento, contesta en verso y huele a cítricos. Aparece y desaparece cuando quiere.",
      imagen: "img/campanas/una_nueva_era/npcs/brandwick.png",
    },
    { nombre: "Cliff",
      tipo: "Granjero ermitaño",
      texto: "En su granja había una animal en una situación deplorable.",
      imagen: "img/campanas/una_nueva_era/npcs/cliff.png",
    },
    { nombre: "Walter Black",
      tipo: "Carpintero",
      texto: "Escapó de [[Yanavalsia]] enfermo. Le prestó su casa al grupo y siguió camino.",
      imagen: "img/campanas/una_nueva_era/npcs/walter_black.png",
    },
    { nombre: "Capitán Isembor",
      tipo: "Capitán de la guardia",
      texto: "Dirige a los guardias de [[Yanavalsia]] y mantiene el orden dentro de lo que puede.",
      imagen: "img/campanas/una_nueva_era/npcs/isembor.png",
    },
    { nombre: "Ilsen",
      tipo: "Sacerdotisa de Pelor",
      texto: "Coordina el tratamiento de los enfermos. Todavía no pudieron verla.",
      imagen: "img/campanas/una_nueva_era/npcs/ilsen.png",
    },
    { nombre: "Calys",
      tipo: "Sacerdotisa de Pelor",
      texto: "Atiende en el [[Templo de Pelor]].",
      // imagen: "",
    },
    { nombre: "Gideon",
      tipo: "Guardia de Yanavalsia",
      texto: "Humano, asustado. Huyó después de la muerte de [[Leoboril]].",
      // imagen: "",
    },
    { nombre: "Leoboril",
      tipo: "Guardia de Yanavalsia",
      texto: "Medio elfo, burlón hasta el final. Lo mató [[Gwaendur]].",
      imagen: "img/campanas/una_nueva_era/npcs/leoboril.png",
    },
    { nombre: "Un Cuervo Cordial",
      tipo: "Remitente desconocido",
      texto: "Firma una carta cortés y amenazante, sellada con un cuervo negro. [[Liraeth]] cree que el dedo que la acompañaba es del cuervo que dejaron ir en el camino.",
      // imagen: "",
    },
  ],
});
