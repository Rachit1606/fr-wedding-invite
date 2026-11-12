import type {
  CouplePhotoMoment,
  GuestProfile,
  WeatherForecastDay,
  WeddingEvent,
  WeddingMetadata,
} from "@/types";

export interface IGuestRepository {
  findBySlug(slug: string): Promise<GuestProfile | null>;
}

export interface IEventRepository {
  listAll(): Promise<WeddingEvent[]>;
  listByIds(eventIds: readonly string[]): Promise<WeddingEvent[]>;
}

export interface IWeatherRepository {
  listWeddingForecast(): Promise<WeatherForecastDay[]>;
}

export interface IWeddingMetadataRepository {
  getMetadata(): Promise<WeddingMetadata>;
}

export interface IGalleryRepository {
  listMoments(): Promise<CouplePhotoMoment[]>;
}
