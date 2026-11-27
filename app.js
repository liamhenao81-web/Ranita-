const baseEmociones = {
  feliz: {
    titulo: "¡Qué alegría verte así, ranita! Cuéntame más...",
    matices: [
      "Radiante", "Agradecida", "Tranquila", "Entusiasmada", "Orgullosa",
      "Con paz mental", "Inspirada", "Ilusionada", "Plena", "Motivada"
    ],
    motivos: [
      "Me salió bien algo que me preocupaba",
      "Tuve un día bonito y tranquilo",
      "Me siento querida y acompañada",
      "Logré avanzar en una meta personal",
      "Simplemente hoy me desperté con buena energía"
    ],
    mensajes: [
      "¡Te felicito de corazón! Disfruta muchísimo este momento porque te lo mereces más que nadie. Eres increíble y me hace inmensamente feliz verte brillar así, te amo ranita.",
      "¡Eres la mejor! Qué orgullo ver cómo avanzas y disfrutas tus días. Guarda esta sensación bonita para recordarla siempre."
    ]
  },

  triste: {
    titulo: "Aquí estoy contigo, ranita. Vamos poco a poco...",
    matices: [
      "Melancólica", "Con ganas de llorar", "Sensible", "Nostálgica", "Desanimada",
      "Vacía", "Apagada", "Herida", "Sola", "Vulnerable"
    ],
    motivos: [
      "Tuve un mal día o una discusión",
      "Extraño a alguien o algo",
      "Me siento incomprendida",
      "Siento que las cosas no salen como esperaba",
      "No hay un motivo claro, solo me siento así hoy"
    ],
    mensajes: [
      "Sabes que siempre estaré aquí para poder animarte, te amo ranita. No tienes que fingir una sonrisa hoy: respira hondo, date permiso de sentirlo y recuerda que no estás sola.",
      "Incluso en los días grises sigues siendo una persona valiosa y fuerte. Tómate tu tiempo, descansa y recuerda lo mucho que te quiero."
    ]
  },

  estres: {
    titulo: "Para un segundo y respira profundo conmigo...",
    matices: [
      "Abrumada", "Ansiosa", "Saturada", "Nerviosa", "Con la mente a mil",
      "Presionada", "Inquieta", "Bloqueada", "Agobiada", "Tensa"
    ],
    motivos: [
      "Tengo demasiadas cosas pendientes a la vez",
      "Me preocupa el futuro o tomar una decisión",
      "Siento mucha presión encima",
      "No me alcanza el tiempo del día",
      "Siento un nudo en el pecho sin razón"
    ],
    mensajes: [
      "No tienes que resolver toda tu vida hoy. Divide todo en pasos chiquitos y haz solo uno a la vez. Confío plenamente en tu capacidad para superar esto, siempre lo logras.",
      "Suelta los hombros, toma un vaso de agua y respira lento. Eres mucho más capaz de lo que tu mente preocupada te hace creer ahora mismo."
    ]
  },

  cansancio: {
    titulo: "Has dado mucho de ti. Mereces descansar...",
    matices: [
      "Agotada físicamente", "Sin batería social", "Con sueño", "Desgastada",
      "Pesada", "Sin fuerzas", "Saturada mentalmente", "Apagada"
    ],
    motivos: [
      "Dormí poco o mal",
      "Trabajé o estudié demasiado",
      "Llevo muchos días cargando con todo",
      "Necesito silencio y desconectar del mundo"
    ],
    mensajes: [
      "Descansar no es perder el tiempo, es recargar tu energía. Hoy ponte en primer lugar, ponte cómoda y date el descanso que tu cuerpo y tu mente te están pidiendo.",
      "Has hecho suficiente por hoy. Apaga las preocupaciones un rato, relájate y déjate cuidar."
    ]
  },

  enfado: {
    titulo: "Es válido sentir rabia. Desahógate aquí...",
    matices: [
      "Frustrada", "Molesta", "Impotente", "Irritada", "Decepcionada",
      "Indignada", "Harta", "Con rabia"
    ],
    motivos: [
      "Alguien fue injusto conmigo",
      "Algo no salió como yo quería",
      "Siento que no me escuchan o no me respetan",
      "Acumulé muchas cosas pequeñas hasta explotar"
    ],
    mensajes: [
      "Tu enojo es completamente válido cuando algo te lastima o es injusto. Date unos minutos para soltar esa tensión sin hacerte daño a ti misma; después lo veremos con calma.",
      "Respira hondo antes de actuar para proteger tu paz mental. Tú vales demasiado como para que un mal rato te arruine por completo."
    ]
  }
};

let emocionActual = null;
let matizElegido = "";

function seleccionarEmocion(claveEmocion) {
  emocionActual = baseEmociones[claveEmocion];
  document.getElementById("titulo-bienvenida").textContent = emocionActual.titulo;

  document.getElementById("paso-matices").classList.remove("oculto");
  document.getElementById("paso-motivos").classList.add("oculto");
  document.getElementById("paso-mensaje").classList.add("oculto");

  const contenedorMatices = document.getElementById("lista-matices");
  contenedorMatices.innerHTML = "";

  emocionActual.matices.forEach(palabra => {
    const boton = document.createElement("button");
    boton.className = "btn-opcion";
    boton.textContent = palabra;
    boton.onclick = () => seleccionarMatiz(palabra);
    contenedorMatices.appendChild(boton);
  });
}

function seleccionarMatiz(palabra) {
  matizElegido = palabra;

  document.getElementById("paso-motivos").classList.remove("oculto");
  document.getElementById("paso-mensaje").classList.add("oculto");

  const contenedorMotivos = document.getElementById("lista-motivos");
  contenedorMotivos.innerHTML = "";

  emocionActual.motivos.forEach(motivo => {
    const boton = document.createElement("button");
    boton.className = "btn-opcion";
    boton.textContent = motivo;
    boton.onclick = () => mostrarConsejoFinal(motivo);
    contenedorMotivos.appendChild(boton);
  });
}

function mostrarConsejoFinal(motivo) {
  const cajaMensaje = document.getElementById("paso-mensaje");
  const textoConsejo = document.getElementById("texto-consejo");

  const listaMensajes = emocionActual.mensajes;
  const mensajeAleatorio = listaMensajes[Math.floor(Math.random() * listaMensajes.length)];

  textoConsejo.innerHTML = `
    <strong>Sentimiento:</strong> ${matizElegido} <br>
    <strong>Motivo:</strong> ${motivo} <br><br>
    💚 ${mensajeAleatorio}
  `;

  cajaMensaje.classList.remove("oculto");
}