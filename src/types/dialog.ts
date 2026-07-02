export type Direction = "right" | "left" | "up" | "down";

export interface Dialog {
  id: number;
  text: string;
  avatarSrc: string;
  avatarAltText: string;
  avatar2Src?: string;
  avatar2AltText?: string;
  avatar2ClassName?: string;
  directionsTail: {
    mobile: Direction;
    desktop: Direction;
  };
  changeDirection: boolean;
  isScientific?: boolean;
  audioSrc?: string;
  audioUnlocked?: boolean;
  isSoundEnabled?: boolean;
}
