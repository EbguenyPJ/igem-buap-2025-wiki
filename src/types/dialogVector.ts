export type Direction = "right" | "left" | "up" | "down";

export interface DialogVector {
  id: number;
  title?: string;
  subtitle?: string;
  text1?: string;
  text2?: string;
  text3?: string;
  text4?: string;
  avatarSrc?: string;
  avatarAltText?: string;
  avatar2Src?: string;
  avatar2AltText?: string;
  avatar3Src?: string;
  avatar3AltText?: string;
  highlightWords?: string[]
  directionsTail: {
    mobile: Direction;
    desktop: Direction;
  };
  changeDirection?: boolean;
  renderType?: "vector1" | "vector2" | "vector3" | "vector4";
}
