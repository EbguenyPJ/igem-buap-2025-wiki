import speech1 from '@/assets/audios/comic/NarratorSpeech1.wav';
import speech2 from '@/assets/audios/comic/NarratorSpeech2.wav';
import speech3 from '@/assets/audios/comic/NarratorSpeech3.wav';
import speech4 from '@/assets/audios/comic/NarratorSpeech4.wav';
import speech5 from '@/assets/audios/comic/NarratorSpeech5.wav';
import speech6 from '@/assets/audios/comic/NarratorSpeech6.wav';
import speech7 from '@/assets/audios/comic/NarratorSpeech7.wav';
import tochtli1 from '@/assets/audios/comic/TochtliSpeech7.mp3';
import tochtli2 from '@/assets/audios/comic/TochtliSpeech8.mp3';
import tochtli3 from '@/assets/audios/comic/TochtliSpeech9.mp3';
import tochtli4 from '@/assets/audios/comic/TochtliSpeech10.mp3';

export const storyData = [
  {
    id: 1, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/panel1.webp", audio_narrador: speech1,
    text_en: `Wise men tell that on a white moon night, the volcano dreamed with a guardian for the breath of the world.`,
    text_es: `Cuentan los sabios que en una noche de luna blanca, el volcán soñó con un guardián del aliento del mundo.`,
  },
  {
    id: 2, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/panel2.webp", audio_narrador: speech2,
    text_en: `Many years ago, at the foothills of Popocatépetl, a bunny named Tochtli was born. But don’t be fooled; it was not just any bunny… his heart beat to the rhythm of science and tradition.`,
    text_es: `Hace mucho tiempo, entre las faldas del Popocatépetl, nació un conejito llamado Tochtli. Pero no te dejes engañar; no era un conejo cualquiera... su corazón latía al ritmo de la ciencia y la tradición.`,
  },
  {
    id: 3, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/panel3.webp", audio_narrador: speech3,
    text_en: `From afar, on a quiet night, he heard a whisper in the air coming from inside of Popocatépetl. ”Tochtli”, it shouted, “the breath of the world is in danger…the lungs of many cannot breathe on their own.”`,
    text_es: `Una noche tranquila a lo lejos escuchó un susurro en el aire proveniente del interior del Popocatépetl. “¡Tochtli!” le gritaba, “el aliento del mundo está en peligro… los pulmones de muchos no pueden respirar por sí solos."`,
  },
  {
    id: 4, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/panel4.webp", audio_narrador: speech4, audio_dialogo: tochtli1,
    text_en: `Popocatépetl spoke with a deep and warm voice:
“Tochtli, you will be the guardian of breath. Find a way for everyone to breathe better. This is your mission.”`,
    text_es: `El Popocatépetl habló con voz profunda y cálida:
“Tochtli, tú serás el guardián del aliento. Busca la manera de que todos puedan respirar mejor. Esta es tu misión.”`,
    dialogue_en: `I’ll do everything I can, great volcano! I’ll find a way to help`,
    dialogue_es: `¡Haré todo lo posible, gran volcán! Buscaré la forma de ayudar.`,
  },
  {
    id: 5, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/panel5.webp", audio_dialogo: tochtli2,
    text_en: `"Yes! I’m ready… This will be a piece of cake!"`,
    text_es: `“¡Sí! Estoy listo… ¡Esto será pan comido!”`,
  },
  {
    id: 6, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/p7.webp", audio_narrador: speech5,
    text_en: `Without a second thought, Tochtli leapt onto the path: he had to find a solution before it was too late.`,
    text_es: `Sin pensarlo dos veces, Tochtli saltó al camino: tenía que encontrar una solución antes de que fuera demasiado tarde.`,
  },
  {
    id: 7, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/p8.webp", audio_narrador: speech6, audio_dialogo: tochtli3,
    text_en: `With the mission in his heart, Tochtli wandered through the city of Puebla, searching for someone who could help people breathe easier.`,
    text_es: `Con la misión en el corazón, Tochtli recorrió la ciudad de Puebla en busca de alguien que pudiera ayudar a las personas a respirar mejor.`,
    dialogue_en: `Who in this great city could help me save the breath of so many?`,
    dialogue_es: `¿Quién en esta gran ciudad podrá ayudarme a salvar el aliento de tantos?`,
  },
  {
    id: 8, image: "https://static.igem.wiki/teams/5575/wikisresource/comic/p9.webp", audio_narrador: speech7, audio_dialogo: tochtli4,
    text_en: `Just when hope seemed to run out, Tochtli discovered he wasn’t alone—there were others searching for solutions too.`,
    text_es: `Cuando la esperanza parecía agotarse, Tochtli descubrió que no estaba solo: alguien más también buscaba soluciones.`,
    dialogue_en: `At last! Here I’ll find the way to help everyone breathe freely.`,
    dialogue_es: `¡Al fin! Aquí encontraré la forma de ayudar a que todos puedan respirar con libertad.`,
  },
];