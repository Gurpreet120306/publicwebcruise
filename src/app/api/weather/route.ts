function condition(code: number) {
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  if (code === 45 || code === 48) return "fog";
  if (code > 0) return "cloudy";
  return "clear";
}

export async function GET() {
  const { WEBCRUISE_WEATHER_LAT: lat, WEBCRUISE_WEATHER_LON: lon, WEBCRUISE_WEATHER_KEY: key } = process.env;
  const fallback = { condition: "clear", wind: false };
  if (!lat?.trim() || !lon?.trim() || !key || !(Math.abs(Number(lat)) <= 90 && Math.abs(Number(lon)) <= 180)) {
    return Response.json(fallback);
  }

  const params = new URLSearchParams({ latitude: lat, longitude: lon, current: "weather_code,wind_speed_10m", apikey: key });
  try {
    const response = await fetch(`https://customer-api.open-meteo.com/v1/forecast?${params}`, {
      next: { revalidate: 1200 },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return Response.json(fallback);
    const { current } = await response.json();
    if (typeof current?.weather_code !== "number") return Response.json(fallback);
    return Response.json({
      condition: condition(current.weather_code),
      wind: current.wind_speed_10m >= 30,
    }, { headers: { "Cache-Control": "public, s-maxage=1200, stale-while-revalidate=600" } });
  } catch {
    return Response.json(fallback);
  }
}
