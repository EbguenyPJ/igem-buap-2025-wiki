import tochtliHappyAvatar from "@/assets/images/avatar/tochtli-happy.png";
import tochtliDeflatingBalloon from "@/assets/images/avatar/tochtli-deflating-balloon.png";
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
    text: "Imagine a balloon that inflates and deflates with each breath. That balloon is like the alveoli in our lungs; for them to function properly, they need a special lubricant called pulmonary surfactant.",
    avatarSrc: tochtliDeflatingBalloon,
    avatarAltText: "Tochtli deflating balloon",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: true,
  },
];
