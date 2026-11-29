
const { Client, GatewayIntentBits, PollLayoutType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const CANAL_ENCUESTAS = 'PON_AQUI_EL_ID_DEL_CANAL';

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

client.once('ready', async () => {
  console.log(`Bot conectado: ${client.user.tag}`);

  const publicar = async () => {
    const canal = await client.channels.fetch(CANAL_ENCUESTAS);
    if (!canal || !canal.isTextBased()) return;

    if (usadas.length === encuestas.length) usadas = [];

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
        question: { text: encuesta.pregunta },
        answers: encuesta.respuestas.map(text => ({
          poll_media: { text }
        })),
        duration: 24,
        allow_multiselect: false,
        layout_type: PollLayoutType.Default
      }
    });

    console.log('Encuesta publicada:', encuesta.pregunta);
  };

  await publicar();
  setInterval(publicar, 24 * 60 * 60 * 1000);
});

client.login(process.env.DISCORD_TOKEN);
