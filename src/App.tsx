import { useState } from "react";
import type { Place } from "./api/Place"; // import typescript interface Place from Place.ts
import LocationSearch from "./components/LocationSearch";
import Map from "./components/Map";

function App() {
  const [place, setPlace] = useState<Place | null>(null); // code between angle brackets defines a generic type of Place object or null

  return (
    <div className="m-2">
      <header>
        <h1 className="font-bold text-2xl text-center mt-9 mb-9">
          Typescript React Maps Application
        </h1>
      </header>
      <main className="h-screen w-screen grid grid-cols-12">
        <section className="col-span-4 p-3">
          <LocationSearch
            onPlaceClick={(place) =>
              setPlace(place)
            } /* relies on type inference */
          />
          <footer className="text-sm fixed left-3 bottom-3 text-blue-600 underline bg-white">
            <a
              href="https://github.com/AddyLopez/typescript-react-maps-app"
              title="To GitHub repository"
              target="_blank"
            >
              Coded by Addy López
            </a>
          </footer>
        </section>
        <section className="col-span-8">
          <Map place={place} />
        </section>
      </main>
    </div>
  );
}

export default App;
