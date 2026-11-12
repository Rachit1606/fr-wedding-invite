export type DoodleStickerKey =
  | "ring-sparkle"
  | "marigold-hearts"
  | "dhol-beats"
  | "kapurthala-heritage"
  | "lotus-blessing";

export type FrameStyle = "arch" | "polaroid" | "stamp";

export interface CouplePhotoMoment {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  locationLabel: string;
  imageSrc: string;
  imageAlt: string;
  doodleKey: DoodleStickerKey;
  frameStyle: FrameStyle;
  tiltClass: string;
}
