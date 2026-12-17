import { useState } from "react";
import type { Place } from "./api/Place"; // import typescript interface Place from Place.ts
import LocationSearch from "./components/LocationSearch";
import Map from "./components/Map";

function App() {
  const [place, setPlace] = useState<Place | null>(null); // code between angle brackets defines a generic type of Place object or null

  return (
    <div className="container">
      <header>
        <h1 className="font-bold text-2xl text-center mt-9 mb-9">
          Typescript React Maps Application
        </h1>
      </header>
      <main className="h-screen w-screen grid grid-cols-12">
        <div className="col-span-3 p-2">
          <LocationSearch
            onPlaceClick={(place) =>
              setPlace(place)
            } /* relies on type inference */
          />
        </div>
        <div className="col-span-9">
          <Map place={place} />
        </div>
      </main>
    </div>
  );
}

export default App;
