export type Direction = "right" | "left" | "up" | "down";

export interface Dialog {
  id: number;
  text: string;
  avatarSrc: string;
  avatarAltText: string;
  directionsTail: {
    mobile: Direction;
    desktop: Direction;
  };
  changeDirection: boolean;
}
