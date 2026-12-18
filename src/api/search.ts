import type { Place } from "./Place";

interface SearchResponse {
  features: {
    geometry: {
      coordinates: number[];
    };
    properties: {
      display_name: string;
      place_id: number;
    };
  }[];
}

const apiURL = import.meta.env.VITE_API_URL;

export const search = async (term: string) => {
  // reconfigure request URL (from "https://nominatim.openstreetmap.org" to avert CORS issue in development
  const response = await fetch(
    `${apiURL || "/api"}/search?q=${term}&format=geojson&addressdetails=1&layer=address&limit=5`,
  ); // geojson format rather than default XML

  const data: SearchResponse = await response.json(); // Add type annotation so it isn't inferred as type "any"

  // reformat API data to conform to Place type expected throughout this application
  const places: Place[] = data.features.map((feature) => {
    return {
      id: feature.properties.place_id,
      name: feature.properties.display_name,
      latitude: feature.geometry.coordinates[1],
      longitude: feature.geometry.coordinates[0],
    }; // Return object of type Place
  });

  return places;
};
