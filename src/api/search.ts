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

export const search = async (term: string) => {
  // reconfigure request URL (from "https://nominatim.openstreetmap.org" to avert CORS issue in development
  const response = await fetch(
    `/api/search?q=${term}&format=geojson&addressdetails=1&layer=address&limit=5`,
  ); // geojson format rather than default XML

  const data: SearchResponse = await response.json(); // Add type annotation so it isn't inferred as type "any"

  console.log(data);
};
