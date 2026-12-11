import type { WeatherCondition, WeatherForecastDay } from "@/types";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export interface WeddingWeatherWidgetProps {
  city: string;
  forecast: WeatherForecastDay[];
}

function WeatherGlyph({ condition }: { condition: WeatherCondition }) {
  if (condition === "clear-evening") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-gold"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        <path d="M19 3v4M21 5h-4" />
      </svg>
    );
  }

  if (condition === "partly-cloudy") {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-amber-600"
        aria-hidden="true"
      >
        <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128" />
        <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
      </svg>
    );
  }

  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="text-amber-500"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function WeddingWeatherWidget({
  city,
  forecast,
}: WeddingWeatherWidgetProps) {
  return (
    <section
      id="weather"
      className="scroll-mt-24 rounded-3xl border border-gold/45 bg-ivory/95 px-5 py-8 shadow-[0_14px_40px_rgba(38,24,26,0.06)] sm:px-8 sm:py-10"
    >
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-crimson uppercase">
          Destination Climate Preview
        </p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          {forecast.length === 1
            ? `${city} Wedding Day Forecast`
            : `${city} Wedding Week Forecast`}
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-muted">
          February in Punjab brings bright winter sunshine, pleasant afternoons,
          and crisp starlit evenings.{" "}
          {forecast.length === 1
            ? "Seasonal outlook for Feb 11, 2027:"
            : "Seasonal outlook for Feb 9–11, 2027:"}
        </p>
        <OrnamentalDivider className="mt-4" />
      </div>

      <div
        className={`mt-7 grid gap-4 ${
          forecast.length === 1 ? "mx-auto max-w-md" : "md:grid-cols-3"
        }`}
      >
        {forecast.map((day) => {
          const celebrationLabel =
            day.dateIso === "2027-02-09"
              ? "Shagun & Ring Ceremony Day"
              : day.dateIso === "2027-02-10"
                ? "Haldi & Jaggo Day"
                : null;
          const isWeddingDay = day.dateIso === "2027-02-11";
          return (
            <div
              key={day.dateIso}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                day.isInvitedDay
                  ? "border-crimson/45 bg-gradient-to-b from-parchment/75 to-ivory shadow-sm"
                  : "border-gold/30 bg-parchment/30 opacity-85"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-crimson uppercase">
                      {day.shortDate}, 2027
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-ink">
                      {day.dayLabel.split("·")[0]?.trim()}
                    </h3>
                  </div>
                  <WeatherGlyph condition={day.condition} />
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {celebrationLabel && (
                    <span className="inline-flex items-center rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-ivory uppercase">
                      {celebrationLabel}
                    </span>
                  )}
                  {isWeddingDay && (
                    <span className="inline-flex items-center rounded-full border border-gold/60 bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-ink uppercase">
                      Wedding Day
                    </span>
                  )}
                </div>

                {/* Temperature Summary */}
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-4xl font-semibold text-ink">
                    {day.highCelsius}°C
                  </span>
                  <span className="text-sm font-medium text-ink-muted">
                    / {day.lowCelsius}°C night
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-crimson">
                  {day.conditionLabel}
                </p>

                {/* Micro Metrics */}
                <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-gold/25 py-2.5 text-center text-[11px]">
                  <div>
                    <dt className="text-ink-muted">Humidity</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {day.humidityPercent}%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Wind</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {day.windKmh} km/h
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Sunset</dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {day.sunsetTime}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-3 space-y-1.5 text-xs">
                <p className="text-ink-muted">
                  <span className="font-semibold text-ink">Golden Hour: </span>
                  {day.goldenHourRange}
                </p>
                <p className="leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">Packing Tip: </span>
                  {day.wardrobeTip}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
