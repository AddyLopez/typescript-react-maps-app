import type { Place } from "../api/Place"; // import Place typescript interface from Place.ts

interface MapProps {
  place: Place | null;
}

function Map({ place }: MapProps) {
  return (
    <section>
      <h3>Map!</h3>
    </section>
  );
}

export default Map;
