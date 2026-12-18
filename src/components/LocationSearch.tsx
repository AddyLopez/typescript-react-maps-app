import { useState, Fragment } from "react";
import type { Place } from "../api/Place"; // import typescript interface Place from Place.ts
import { search } from "../api/search";

interface LocationSearchProps {
  onPlaceClick: (place: Place) => void;
}

function LocationSearch({ onPlaceClick }: LocationSearchProps) {
  const [term, setTerm] = useState(""); // generic type unnecessary in this case due to type inference
  const [places, setPlaces] = useState<Place[]>([]); // generic type of array of Place objects defined in angle brackets

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const results = await search(term);
    setPlaces(results);
  };

  return (
    <section>
      <section>
        <form onSubmit={handleSubmit}>
          <label className="font-bold text-xl" htmlFor="term">
            Search for a City:
          </label>
          <input
            className="border border-gray-300 rounded-md shadow-sm focus:border-indigo-500 px-4 py-2 mt-2 w-full"
            id="term"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </form>
      </section>
      <section>
        <h3 className="font-bold mt-6 mb-2 text-xl">Locations Found:</h3>
        <div className="grid grid-cols-[1fr_40px] gap-2 mt-2 items-center">
          {places.map((place) => {
            return (
              <Fragment key={place.id}>
                <p className="text-sm">{place.name}</p>
                <button
                  className="bg-blue-500 text-sm text-white font-bold py-1 px-1 rounded cursor-pointer"
                  onClick={() => onPlaceClick(place)}
                >
                  Go
                </button>
                <div className="border-b w-full col-span-2 mt-2 mb-2" />
              </Fragment>
            );
          })}
        </div>
      </section>
    </section>
  );
}

export default LocationSearch;
