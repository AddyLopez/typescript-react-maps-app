import { useState } from "react";
import type { Place } from "../api/Place"; // import typescript interface Place from Place.ts

function LocationSearch() {
  const [places, setPlaces] = useState<Place[]>([]); // generic type of array of Place objects defined in angle brackets

  return (
    <section>
      <h2>Search for a location!</h2>
    </section>
  );
}

export default LocationSearch;
