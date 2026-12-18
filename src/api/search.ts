export const search = async (term: string) => {
  // reconfigure request URL (from "https://nominatim.openstreetmap.org" to avert CORS issue in development
  const response = await fetch(
    `/api/search?q=${term}&format=geojson&addressdetails=1&layer=address&limit=5`,
  ); // geojson format rather than default XML

  const data = await response.json();

  console.log(data);
};
