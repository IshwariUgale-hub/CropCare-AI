
import httpx

from fastapi import APIRouter, HTTPException, Query

router = APIRouter(prefix="/weather", tags=["Weather"])

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"


def get_weather_description(code):
    descriptions = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snowfall",
        73: "Moderate snowfall",
        75: "Heavy snowfall",
        80: "Rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail"
    }

    return descriptions.get(code, "Weather information unavailable")


@router.get("/")
async def get_weather(city: str = Query(..., min_length=2, max_length=100)):

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:

            # Find city coordinates
            geo_response = await client.get(
                GEOCODING_URL,
                params={
                    "name": city,
                    "count": 1,
                    "language": "en",
                    "format": "json"
                }
            )

            geo_response.raise_for_status()
            geo_data = geo_response.json()

            locations = geo_data.get("results", [])

            if not locations:
                raise HTTPException(
                    status_code=404,
                    detail="City not found. Please enter another city."
                )

            location = locations[0]

            latitude = location["latitude"]
            longitude = location["longitude"]

            # Fetch current weather and five-day forecast
            weather_response = await client.get(
                FORECAST_URL,
                params={
                    "latitude": latitude,
                    "longitude": longitude,
                    "current": (
                        "temperature_2m,"
                        "relative_humidity_2m,"
                        "apparent_temperature,"
                        "is_day,"
                        "precipitation,"
                        "weather_code,"
                        "wind_speed_10m"
                    ),
                    "daily": (
                        "weather_code,"
                        "temperature_2m_max,"
                        "temperature_2m_min,"
                        "precipitation_probability_max"
                    ),
                    "forecast_days": 5,
                    "timezone": "auto"
                }
            )

            weather_response.raise_for_status()
            weather_data = weather_response.json()

            current = weather_data["current"]
            daily = weather_data["daily"]

            forecast = []

            for index in range(len(daily["time"])):
                code = daily["weather_code"][index]

                forecast.append({
                    "date": daily["time"][index],
                    "description": get_weather_description(code),
                    "weather_code": code,
                    "max_temperature": daily["temperature_2m_max"][index],
                    "min_temperature": daily["temperature_2m_min"][index],
                    "rain_probability": daily["precipitation_probability_max"][index]
                })

            return {
                "location": {
                    "city": location["name"],
                    "state": location.get("admin1"),
                    "country": location["country"]
                },
                "current": {
                    "temperature": current["temperature_2m"],
                    "feels_like": current["apparent_temperature"],
                    "humidity": current["relative_humidity_2m"],
                    "wind_speed": current["wind_speed_10m"],
                    "precipitation": current["precipitation"],
                    "is_day": current["is_day"],
                    "weather_code": current["weather_code"],
                    "description": get_weather_description(
                        current["weather_code"]
                    ),
                    "time": current["time"]
                },
                "forecast": forecast
            }

    except HTTPException:
        raise

    except httpx.HTTPError:
        raise HTTPException(
            status_code=503,
            detail="Weather service is temporarily unavailable."
        )

    except (KeyError, IndexError, TypeError, ValueError):
        raise HTTPException(
            status_code=502,
            detail="Invalid weather data received from the weather service."
        )
