/* =========================================================
   CONTENIDO DEL BLOG — edita solo este archivo.
   ---------------------------------------------------------
   CITAS: se rota una por día (en orden). Agrega todas las que quieras.
   POSTS: cada publicación necesita un "id" único (sin espacios).
     tipo: "articulo" | "meditacion"
     fecha: "AAAA-MM-DD"
     contenido: lista de párrafos. Prefijos opcionales:
        "## " = subtítulo     "> " = cita destacada
   ========================================================= */
window.CITAS = [
  {
    texto: "No es que tengamos poco tiempo, sino que perdemos mucho.",
    autor: "Séneca",
    obra: "Sobre la brevedad de la vida",
    reflexion: "Rara vez nos falta tiempo; nos falta decidir qué merece el que ya tenemos. Hoy, elige una sola cosa a la que darle tu atención completa."
  },
  {
    texto: "No son las cosas las que nos perturban, sino los juicios que hacemos sobre ellas.",
    autor: "Epicteto",
    obra: "Enquiridión",
    reflexion: "Entre lo que ocurre y lo que sentimos hay una frase interior. Vale la pena escucharla antes de creerle."
  },
  {
    texto: "Caminante, no hay camino, se hace camino al andar.",
    autor: "Antonio Machado",
    obra: "Proverbios y cantares",
    reflexion: "Esperar a tener el mapa completo es otra forma de no salir. El primer paso también es una respuesta."
  }
];

window.POSTS = [
  {
    id: "el-arte-de-la-atencion",
    tipo: "articulo",
    titulo: "El arte de la atención en tiempos de ruido",
    fecha: "2026-11-20",
    resumen: "Atender es una forma de cuidado, y hoy es el recurso que más fácilmente regalamos sin darnos cuenta.",
    etiquetas: ["atención", "hábitos", "actualidad"],
    contenido: [
      "Hace unos años habría dicho que mi problema era la falta de tiempo. Hoy sospecho que es otro: reparto mi atención en porciones tan pequeñas que ninguna alcanza para nada.",
      "## Lo que cuesta cambiar de tarea",
      "Cada vez que interrumpimos lo que hacemos para mirar una notificación, el cuerpo sigue en el mismo lugar pero la mente tarda en volver. No es un fallo de carácter: es el diseño de herramientas pensadas para que miremos una vez más.",
      "> La atención es lo único que damos sin que nadie nos lo pida por escrito.",
      "## Tres gestos pequeños",
      "Primero, elegir una sola tarea por bloque de treinta minutos y decirla en voz alta antes de empezar. Segundo, dejar el teléfono en otra habitación durante las comidas. Tercero, terminar el día anotando en una línea qué merecía haber recibido más de mi atención.",
      "Ninguno de estos gestos resuelve el ruido del mundo. Lo que hacen es devolverme la sensación de que mi día lo atravesé yo, y no lo que llegó a mi pantalla.",
      "Quizá la pregunta útil no sea cómo hacer más cosas, sino a qué quiero estar entero."
    ]
  },
  {
    id: "lo-que-queda-del-dia",
    tipo: "meditacion",
    titulo: "Lo que queda del día",
    fecha: "2026-11-12",
    resumen: "Una meditación breve sobre la hora en que todo se aquieta y aparece lo importante.",
    etiquetas: ["silencio", "introspección", "poesía"],
    contenido: [
      "Cuando la luz baja y la casa deja de pedirme cosas, queda algo que durante el día no escuchaba.",
      "No es una idea. Es más bien una temperatura: la certeza tranquila de que no todo lo que hice era necesario, y de que aun así estuvo bien.",
      "Hay días que se gastan como moneda y otros que se guardan como piedra en el bolsillo.\nDe estos últimos no sé decir el motivo.\nSolo sé que los reconozco por la manera en que pesan al final.",
      "Hoy no logré casi nada de lo que prometí. Pero miré el cielo cuando se puso naranja, y le contesté una pregunta a alguien sin apuro.",
      "Tal vez la vida buena se parezca menos a una lista terminada y más a esto: una mesa limpia, una taza tibia y la libertad de no explicarle nada a nadie.",
      "Mañana habrá ruido de nuevo. Esta noche me alcanza con saber que puedo volver aquí."
    ]
  }
];
