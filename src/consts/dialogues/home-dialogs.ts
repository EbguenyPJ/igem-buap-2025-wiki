import tochtliHappyAvatar from "@/assets/images/avatar/tochtli-happy.png";
import tochtliDeflatingBalloon from "@/assets/images/avatar/tochtli-deflating-balloon.png";
import tochtliInflatingBallon from "@/assets/images/avatar/tochtli-inflating-balloon.png";
import pulmones from "@/assets/images/draws/pulmones.png";
import alveolos from "@/assets/images/draws/alveolos.png";
import tochtliADN from "@/assets/images/avatar/tochtli-adn.png";
import pichiaPastoris from "@/assets/images/draws/pichiapastoris-capa.png";
import tochtliWithHisLaptop from "@/assets/images/avatar/tochtli-with-his-laptop.png";
import tochtliWithPichia from "@/assets/images/avatar/tochtli-with-pichia.png";

import { Dialog } from "@/types/dialog";

export const homeDialogues: Dialog[] = [
  {
    id: 1,
    text: "Hi everyone! My name's Tochtli, I'm a small volcano rabbit with a passion for science and innovation. I love exploring the world of synthetic biology and discovering new ways of improving people's lives.",
    avatarSrc: tochtliHappyAvatar,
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
    avatar2AltText: "Alveolis",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 4,
    text: "But, what if we could create a biosynthetic pulmonary surfactant using the yeast Pichia pastoris as our tool? That is exactly what the iGEM BUAP team is working on!",
    avatarSrc: tochtliADN,
    avatarAltText: "Tochtli ADN",
    avatar2Src: pichiaPastoris,
    avatar2AltText: "Pichia pastoris",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 5,
    text: "Join us on this exciting journey and discover how synthetic biology can improve people's health and lives!",
    avatarSrc: tochtliWithHisLaptop,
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
    avatarAltText: "Tochtli with Pichia",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: false,
  },
];
