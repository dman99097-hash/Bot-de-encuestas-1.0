const {
  Client,
  GatewayIntentBits
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const CANAL_ENCUESTAS = '1575630936781881527';

const encuestas = [
  {
    pregunta: '¿Qué contenido quieres ver en DELTAMAN?',
    respuestas: ['Tutoriales', 'Scripts', 'Trucos de Roblox', 'Noticias']
  },
  {
    pregunta: '¿Qué juego de Roblox merece más scripts?',
    respuestas: ['Blox Fruits', 'Brookhaven', 'Rivals', 'Natural Disaster']
  },
  {
    pregunta: '¿Qué executor utilizas?',
    respuestas: ['Delta', 'Codex', 'Arceus X', 'Otro']
  },
  {
    pregunta: '¿Qué evento hacemos en DELTAMAN?',
    respuestas: ['Sorteo', 'Concurso', 'Noche de Roblox', 'Preguntas']
  }
];

let usadas = [];

async function publicarEncuesta() {
  const canal = await client.channels.fetch(CANAL_ENCUESTAS);

  if (!canal || !canal.isTextBased()) {
    throw new Error('No se encontró el canal de encuestas.');
  }

  if (usadas.length === encuestas.length) {
    usadas = [];
  }

  const disponibles = encuestas
    .map((_, i) => i)
    .filter(i => !usadas.includes(i));

  const indice = disponibles[
    Math.floor(Math.random() * disponibles.length)
  ];

  usadas.push(indice);

  const encuesta = encuestas[indice];

  await canal.send({
    content: '📊 **ENCUESTA DIARIA | DELTAMAN**',
    poll: {
      question: {
        text: encuesta.pregunta
      },
      answers: encuesta.respuestas.map(respuesta => ({
        text: respuesta
      })),
      duration: 24,
      allowMultiselect: false
    }
  });

  console.log('Encuesta publicada:', encuesta.pregunta);
}

client.once('clientReady', async () => {
  console.log(`Bot conectado: ${client.user.tag}`);

  try {
    await publicarEncuesta();
  } catch (error) {
    console.error('Error al publicar:', error);
  }

  setInterval(async () => {
    try {
      await publicarEncuesta();
    } catch (error) {
      console.error('Error en encuesta diaria:', error);
    }
  }, 24 * 60 * 60 * 1000);
});

client.login(process.env.DISCORD_TOKEN);
