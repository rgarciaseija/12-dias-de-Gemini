export const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 50;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro extends CartaInput {
  id: string;
  respuesta: string;
  fecha: string;
}

type PlantillaRespuesta = (datos: CartaInput) => string;

const PLANTILLAS_RESPUESTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},

¡Jo, jo, jo! Muchas gracias por enviarme tu carta desde ${ciudad}. Esta mañana, mientras nevaba suavemente sobre el Polo Norte, los elfos la colocaron justo encima de mi escritorio junto a una taza de chocolate caliente.

Leí cada palabra con una enorme sonrisa. Aquí en el taller, los elfos no paran de envolver regalos y afinar los últimos detalles, mientras Rodolfo ya está practicando sus vuelos nocturnos para que el trineo ilumine el cielo rumbo a ${ciudad} en Nochebuena.

Sigue compartiendo tu alegría con quienes te rodean. ¡Nos vemos muy pronto bajo las estrellas!

Con todo mi cariño navideño,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}!

Qué emoción recibir noticias tuyas desde ${ciudad}. Te agradezco de corazón por tomarte el tiempo de escribirme una carta tan especial; mensajes como el tuyo llenan de magia cada rincón de nuestra aldea.

En este momento, los elfos están revisando la lista de deseos y preparando el trineo con mucho esmero. Incluso Rodolfo se acercó a curiosear tu sobre y movió su nariz brillante de pura felicidad al saber que pronto visitaremos ${ciudad}.

Mantén viva esa ilusión tan bonita durante estas fiestas. ¡Tu carta ya ocupa un lugar muy especial en mi buzón!

Un abrazo enorme desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre} de ${ciudad},

¡Muchas gracias por tu maravillosa carta! Apenas llegó al buzón del Polo Norte, el elfo cartero me la trajo corriendo entre risas y villancicos.

Leer lo que escribiste nos dio un impulso extra de energía a todo el equipo. El trineo ya está casi listo en el hangar, los elfos terminan de pulir los cascabeles y Rodolfo lidera los ensayos para que nuestro viaje hasta ${ciudad} sea inolvidable.

Nunca dejes de creer en la magia de los pequeños gestos. ¡Que tengas una Navidad llena de paz, luz y momentos inolvidables!

Con afecto festivo,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},

¡Qué alegría tan grande me dio abrir tu carta llegada desde ${ciudad}! Gracias por compartir tus palabras y tus buenos deseos conmigo en esta época tan especial del año.

Mientras te escribo esta postal, los elfos cantan en el taller preparando sorpresas y ajustando las riendas del trineo. Rodolfo me pidió que te mande un saludo muy especial: dice que el cielo de ${ciudad} siempre se ve precioso en Navidad.

Guarda este recuerdo con cariño y disfruta mucho con tu familia y amigos. ¡Feliz Navidad!

Tu amigo del Polo Norte,
Santa Claus`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus usando plantillas en español.
 *
 * Esta función está aislada intencionalmente para poder reemplazarse en el futuro
 * por una llamada asíncrona a un modelo de IA (por ejemplo, Gemini) sin modificar
 * la interfaz ni el contrato de la API.
 */
export function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): string {
  const indice = Math.floor(Math.random() * PLANTILLAS_RESPUESTA.length);
  const plantilla = PLANTILLAS_RESPUESTA[indice];
  return plantilla({ nombre, ciudad, carta });
}

const globalForSanta = globalThis as typeof globalThis & {
  __correspondenciaSantaStore?: CartaRegistro[];
};

function obtenerStore(): CartaRegistro[] {
  if (!globalForSanta.__correspondenciaSantaStore) {
    globalForSanta.__correspondenciaSantaStore = [];
  }
  return globalForSanta.__correspondenciaSantaStore;
}

export function guardarCarta(registro: CartaRegistro): void {
  const store = obtenerStore();
  store.unshift(registro);
  if (store.length > MAX_CARTAS_EN_MEMORIA) {
    store.length = MAX_CARTAS_EN_MEMORIA;
  }
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...obtenerStore()];
}
