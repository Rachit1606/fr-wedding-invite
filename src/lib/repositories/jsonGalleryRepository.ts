import galleryData from "@/data/gallery.json";
import type { CouplePhotoMoment } from "@/types";
import type { IGalleryRepository } from "./interfaces";

const typedGallery = galleryData as CouplePhotoMoment[];

export class JsonGalleryRepository implements IGalleryRepository {
  private readonly moments: CouplePhotoMoment[];

  constructor(moments: readonly CouplePhotoMoment[] = typedGallery) {
    this.moments = [...moments];
  }

  async listMoments(): Promise<CouplePhotoMoment[]> {
    return this.moments;
  }
}
