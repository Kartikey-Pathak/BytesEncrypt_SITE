import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import countries110m from "world-atlas/countries-110m.json";

export const WORLD_WIDTH = 1000;
export const WORLD_HEIGHT = 500;

const allCountries = feature(countries110m, countries110m.objects.countries);

const inhabitedFeatures = allCountries.features.filter(
  (country) => String(country.id) !== "010"
);

const inhabitedCollection = {
  type: "FeatureCollection",
  features: inhabitedFeatures,
};

const projection = geoNaturalEarth1().fitExtent(
  [
    [24, 18],
    [WORLD_WIDTH - 24, WORLD_HEIGHT - 18],
  ],
  inhabitedCollection
);

const pathGenerator = geoPath(projection);

const COUNTRY_PATHS = inhabitedFeatures
  .map((country, index) => ({
    key: country.id ? String(country.id) : `country-${index}`,
    d: pathGenerator(country) || "",
  }))
  .filter((item) => item.d.length > 0);

export function projectCoordinate(coordinates) {
  const projected = projection(coordinates);
  if (!projected) return { x: 0, y: 0 };
  return { x: projected[0], y: projected[1] };
}

export function WorldMap({ className = "" }) {
  return (
    <svg
      viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="bytesMapLand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEF2FF" />
          <stop offset="100%" stopColor="#E6ECFB" />
        </linearGradient>
      </defs>

      <g
        fill="url(#bytesMapLand)"
        stroke="#CBD5E1"
        strokeWidth="0.65"
        strokeLinejoin="round"
      >
        {COUNTRY_PATHS.map((country) => (
          <path key={country.key} d={country.d} />
        ))}
      </g>
    </svg>
  );
}
