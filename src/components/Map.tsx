import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

import type { Place } from "../api/Place"; // import Place typescript interface from Place.ts

interface MapProps {
  place: Place | null;
}

const customMarker = L.divIcon({
  className: "custom-pin",
  html: `<div style="background-color: #2563eb; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
});

function Map({ place }: MapProps) {
  const mapRef = useRef<LeafletMap | null>(null); // Reference is to initial value of type null or to LeafletMap type once rendered

  useEffect(() => {
    if (mapRef.current && place) {
      mapRef.current.flyTo([place.latitude, place.longitude]);
    }
  }, [place]);

  return (
    <MapContainer
      ref={mapRef}
      center={[35.69, -105.94]}
      zoom={12}
      scrollWheelZoom
      className="h-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {place && (
        <Marker
          position={[place.latitude, place.longitude]}
          icon={customMarker}
        />
      )}
    </MapContainer>
  );
}

export default Map;
