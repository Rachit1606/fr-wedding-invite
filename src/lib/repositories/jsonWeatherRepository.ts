import fs from "fs";
import path from "path";
import weatherData from "@/data/weather.json";
import weddingData from "@/data/wedding.json";
import type { WeatherForecastDay, WeddingMetadata, WeddingTrack } from "@/types";
import type {
  IWeatherRepository,
  IWeddingMetadataRepository,
} from "./interfaces";

const typedWeather = weatherData as WeatherForecastDay[];
const typedWedding = weddingData as WeddingMetadata;

function formatTrackTitle(filename: string): string {
  const base = filename.replace(/\.mp3$/i, "");
  if (base.toLowerCase() === "aajsajeya") return "Aaj Sajeya";
  if (base.toLowerCase() === "alfaaz") return "Alfaaz";
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export class JsonWeatherRepository implements IWeatherRepository {
  private readonly forecast: WeatherForecastDay[];

  constructor(forecast: readonly WeatherForecastDay[] = typedWeather) {
    this.forecast = [...forecast];
  }

  async listWeddingForecast(): Promise<WeatherForecastDay[]> {
    return this.forecast;
  }
}

export class JsonWeddingMetadataRepository implements IWeddingMetadataRepository {
  private readonly metadata: WeddingMetadata;

  constructor(metadata: WeddingMetadata = typedWedding) {
    this.metadata = metadata;
  }

  async getMetadata(): Promise<WeddingMetadata> {
    try {
      const audioDir = path.join(process.cwd(), "public", "audio");
      if (fs.existsSync(audioDir)) {
        const files = fs
          .readdirSync(audioDir)
          .filter((file) => file.toLowerCase().endsWith(".mp3"));

        if (files.length > 0) {
          const existingPlaylist: WeddingTrack[] =
            this.metadata.music?.playlist || [];

          // Preserve existing order or prioritize configured playlist, then append newly discovered
          const discoveredTracks: WeddingTrack[] = [];

          // First add existing defined tracks if their file exists
          for (const track of existingPlaylist) {
            const filename = path.basename(track.src);
            if (files.includes(filename)) {
              discoveredTracks.push(track);
            }
          }

          // Then append any newly added mp3 files in public/audio not yet in playlist
          for (const file of files) {
            const trackSrc = `/audio/${file}`;
            const alreadyAdded = discoveredTracks.some(
              (t) => t.src.toLowerCase() === trackSrc.toLowerCase(),
            );
            if (!alreadyAdded) {
              discoveredTracks.push({
                id: file.replace(/\.mp3$/i, "").toLowerCase(),
                title: formatTrackTitle(file),
                subtitle: "Wedding Celebration Song",
                src: trackSrc,
              });
            }
          }

          return {
            ...this.metadata,
            music: {
              ...this.metadata.music,
              title: this.metadata.music?.title || "Wedding Playlist",
              subtitle: this.metadata.music?.subtitle || "Celebrations",
              trackSrc: discoveredTracks[0]?.src || this.metadata.music?.trackSrc,
              playlist: discoveredTracks,
            },
          };
        }
      }
    } catch {
      // Fallback safely to static metadata
    }

    return this.metadata;
  }
}
