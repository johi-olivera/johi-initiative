agregarCampana({
  nombre: "D&D: ORT",
  estado: "En curso",
  color: "#3b56b5",      // color de la tapa y del encabezado
  emblema: "luna",      // torre, luna, espada o llama

  personajes: [
    {
      nombre: "Polter Crubonte",
      jugador: "Joni",
      especie: "Kenku",
      clase: "Monje",
      nivel: 1,
      origen: "Masajista",
      alineamiento: "Caótico Bueno",
      imagen: "img/campanas/ort/personajes/poli.png",
      frase: "Libertad por sobre todo para los inocentes.",

      vida: 10,
      ca: 16,
      velocidad: "30 [9m]",

      atributos: { FUE: 10, DES: 16, CON: 14, INT: 8, SAB: 16, CAR: 10 },
      salvaciones: ["FUE", "DES"],                       // en las que es competente
      habilidades: ["Acrobacias", "Medicina", "Naturaleza", "Percepción", "Perspicacia", "Persuasión"], // en las que es competente

      rasgos: [
        { nombre: "Duplicación Experta", texto: "Ventaja en las pruebas para copiar con exactitud escritos u objetos artesanales." },
        { nombre: "Imitación", texto: "Imita sonidos y voces que haya escuchado. Se descubre con Sabiduría (Perspicacia) CD 10." },
        { nombre: "Memoria Kenku", texto: "Antes de tirar, puede darse ventaja en una prueba con una habilidad en la que sea competente. 2 usos por descanso largo." },
        { nombre: "Artes Marciales", texto: `
          Sin armadura ni escudo, y desarmado o solo con armas de monje:

          - Puede usar DES en lugar de FUE para atacar y dañar.
          - Puede usar su dado de artes marciales como daño.
          - Si ataca desarmado o con un arma de monje, suma un ataque desarmado como acción adicional.
        ` },
        { nombre: "Defensa Sin Armadura", texto: "Sin armadura ni escudo, su CA es 10 + DES + SAB." },
      ],
      otras: ["Armas: Armas sencillas, Espada Corta", "Armaduras: Ninguna", "Herramientas: Melódica, Herramientas de artesano, Kit de herborista", "Idiomas: Común"],  // idiomas y otras competencias
      trasfondo: `
        Polter "Poli" Crubonte creció en una ciudad con sus padres y su hermana mayor. A los 16 abrió un salón de masajes, un refugio tranquilo lejos del ruido. A los 20 perdió a sus padres por causas naturales.

        Cuando tenía 24, una dictadura tomó la ciudad y fue declarando enemigos a cada vez más grupos. Para cuando la gente reaccionó, ya era tarde. A los 25 huyó solo: su hermana creía que todavía se podía hacer algo y no quiso irse.

        Hoy vaga por el mundo investigando a ese gobierno y haciéndose fuerte para volver y liberar a su gente. Desconfía de todo gobierno, de sus leyes y de sus fuerzas armadas.
      `,
    },
  ],
});
