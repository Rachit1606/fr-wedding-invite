export type WeatherCondition =
  | "sunny"
  | "partly-cloudy"
  | "clear-evening"
  | "breezy";

export interface WeatherForecastDay {
  dateIso: string;
  dayLabel: string;
  shortDate: string;
  condition: WeatherCondition;
  conditionLabel: string;
  highCelsius: number;
  lowCelsius: number;
  humidityPercent: number;
  windKmh: number;
  sunsetTime: string;
  goldenHourRange: string;
  wardrobeTip: string;
  /**
   * Populated dynamically per guest by `InvitationService` so UI can highlight
   * the specific dates the guest is attending.
   */
  isInvitedDay?: boolean;
}
