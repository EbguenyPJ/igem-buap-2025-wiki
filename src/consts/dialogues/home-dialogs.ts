// HOME section images replaced with iGEM URLs
const tochtliHappyAvatar = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-happy.webp";
const tochtliDeflatingBalloon = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-deflating-balloon.webp";
const tochtliInflatingBallon = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-inflating-balloon.webp";
const pulmones = "https://static.igem.wiki/teams/5575/wikisresource/pulmones.webp";
const alveolos = "https://static.igem.wiki/teams/5575/wikisresource/alveolos.webp";
const tochtliADN = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-adn.webp";
const pichiaPastoris = "https://static.igem.wiki/teams/5575/wikisresource/pichiapastoris-capa.webp";
const tochtliWithHisLaptop = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-with-his-laptop.webp";
const tochtliWithPichia = "https://static.igem.wiki/teams/5575/wikisresource/tochtli-with-pichia.webp";

import tochtliSpeech1 from "@/assets/audios/TochtliSpeech1.mp3";
import tochtliSpeech2 from "@/assets/audios/TochtliSpeech2.mp3";
import tochtliSpeech3 from "@/assets/audios/TochtliSpeech3.mp3";
import tochtliSpeech4 from "@/assets/audios/TochtliSpeech4.mp3";
import tochtliSpeech5 from "@/assets/audios/TochtliSpeech5.mp3";
import tochtliSpeech6 from "@/assets/audios/TochtliSpeech6.mp3";

import { Dialog } from "@/types/dialog";

export const homeDialogues: Dialog[] = [
  {
    id: 1,
    text: "Hi everyone! My name's Tochtli, I'm a small volcano rabbit with a passion for science and innovation. I love exploring the world of synthetic biology and discovering new ways of improving people's lives.",
    avatarSrc: tochtliHappyAvatar,
    audioSrc: tochtliSpeech1,
    avatarAltText: "Tochtli happy avatar",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 2,
    text: "Imagine a balloon that inflates and deflates with each breath",
    avatarSrc: tochtliDeflatingBalloon,
    avatarAltText: "Tochtli deflating balloon",
    avatar2Src: tochtliInflatingBallon,
    audioSrc: tochtliSpeech2,
    avatar2AltText: "Tochtli inflating balloon",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: false,
  },
  {
    id: 3,
    text: "That balloon is like the alveoli in our lungs; for them to function properly, they need a special lubricant called pulmonary surfactant",
    avatarSrc: pulmones,
    avatarAltText: "Lungs",
    avatar2Src: alveolos,
    audioSrc: tochtliSpeech3,
    avatar2AltText: "Alveolis",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
    isScientific: true,
  },
  {
    id: 4,
    text: "But, what if we could create a biosynthetic pulmonary surfactant using the yeast Pichia pastoris as our tool? That is exactly what the iGEM BUAP team is working on!",
    avatarSrc: tochtliADN,
    avatarAltText: "Tochtli ADN",
    avatar2Src: pichiaPastoris,
    audioSrc: tochtliSpeech4,
    avatar2AltText: "Pichia pastoris",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
    isScientific: true,
    avatar2ClassName: "scale-x-[-1]", // Flip the image horizontally
  },
  {
    id: 5,
    text: "Join us on this exciting journey and discover how synthetic biology can improve people's health and lives!",
    avatarSrc: tochtliWithHisLaptop,
    audioSrc: tochtliSpeech5,
    avatarAltText: "Tochtli with his laptop",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: true,
  },
  {
    id: 6,
    text: "With Pichia pastoris as our ally, we're ready to inflate the innovation balloons and make breathing easier for everyone",
    avatarSrc: tochtliWithPichia,
    audioSrc: tochtliSpeech6,
    avatarAltText: "Tochtli with Pichia",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: false,
  },
];
