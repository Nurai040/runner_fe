"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
export default function Map({ location }: { location: string }) {
  const [coords, setCoords] = useState<[number, number] | null>(null);

  useEffect(() => {
    fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${location}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data[0]) {
          setCoords([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
        }
      });
  }, [location]);

  if (!coords) return <p>Loading map...</p>;

  return (
    <MapContainer
      center={coords}
      zoom={13}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={coords}>
        <Popup>{location}</Popup>
      </Marker>
    </MapContainer>
  );
}
