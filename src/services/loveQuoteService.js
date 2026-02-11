const localQuotes = [
  "En cada latido de mi corazón, susurro tu nombre",
  "Eres la razón por la que creo en el amor verdadero",
  "Contigo, cada momento se convierte en un recuerdo eterno",
  "Tu sonrisa es mi lugar favorito en todo el mundo",
  "Amarte es la mejor decisión que he tomado en mi vida",
  "Cada día a tu lado es un regalo que atesoro",
  "Eres mi persona favorita en todo el universo",
  "Tu amor es la melodía más hermosa de mi vida",
  "No necesito el mundo entero, solo necesito estar contigo",
  "Cada segundo a tu lado vale más que toda una eternidad",
  "Mi corazón encontró su hogar en ti",
  "Eres el sueño del que nunca quiero despertar",
  "Junto a ti, hasta lo ordinario se vuelve extraordinario",
  "Tu amor ilumina hasta los días más oscuros",
  "Eres la historia de amor que siempre quise vivir",
  "Cada vez que te veo, me enamoro de nuevo",
  "Contigo aprendí que el amor verdadero sí existe",
  "Eres mi hoy, mi mañana y mi siempre",
  "Tu risa es la canción que mi corazón quiere escuchar por siempre",
  "Gracias por hacer de mi vida una hermosa historia de amor",
  "Eres el motivo de mi sonrisa cada mañana",
  "Mi vida comenzó el día que te conocí",
  "Contigo, cada día es San Valentín",
  "Eres todo lo que pedí y más de lo que imaginé",
  "Te amo más de lo que las palabras pueden expresar",
  "Eres mi complemento perfecto",
  "Cada momento contigo es un tesoro que guardo en el alma",
  "Tu amor me hace ser una mejor persona cada día",
  "No existe distancia que mi amor por ti no pueda recorrer",
  "Eres la estrella más brillante de mi universo"
];

let lastIndex = -1;

export function getRandomLocalQuote() {
  let index;
  do {
    index = Math.floor(Math.random() * localQuotes.length);
  } while (index === lastIndex && localQuotes.length > 1);
  lastIndex = index;
  return localQuotes[index];
}

export async function fetchLoveQuote() {
  // Use local quotes directly (more reliable and in Spanish)
  return getRandomLocalQuote();
}
