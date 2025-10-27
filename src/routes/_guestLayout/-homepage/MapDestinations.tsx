import { useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from "react-leaflet";
import L, { type LatLngExpression, type LatLngTuple } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useQuery } from "@tanstack/react-query";
import { mapDestinations } from "@/service/destination-service";
import { DestinationSearchbar, type Destination as SearchDestination } from "./searchbar-destination";

import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

delete (L.Icon.Default as any).prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

interface Itinerary {
  id: string;
  name_itinerary: string;
}

interface Destination extends SearchDestination {
  latitude: number;
  longitude: number;
  itineraries: Itinerary[];
}

export default function MapDestinations() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [activeDestinations, setActiveDestinations] = useState<Destination[]>([]);

  const { data: destinations = [], isLoading, isError } = useQuery(mapDestinations());

  // Aggiorna destinazioni attive filtrate
  const handleDataDestinationUpdate = (updatedDestinations: Destination[]) => {
    const filtered = updatedDestinations.filter(d => d.is_enabled);
    setActiveDestinations(filtered);
  };

  // Imposta le destinazioni attive al caricamento iniziale
  useMemo(() => {
    if (destinations.length > 0) handleDataDestinationUpdate(destinations);
  }, [destinations]);

  // Centro della mappa
  const center = useMemo<LatLngExpression>(() => {
    const data = activeDestinations.length > 0 ? activeDestinations : destinations;
    if (data.length > 0) {
      const avgLat = data.reduce((s : number, d : Destination) => s + d.latitude, 0) / data.length;
      const avgLng = data.reduce((s : number, d : Destination) => s + d.longitude, 0) / data.length;
      return [avgLat, avgLng];
    }
    return [41.9028,12.4964];
  }, [activeDestinations, destinations]);
  if (isLoading) return <div>Caricamento mappa...</div>;
  if (isError) return <div>Errore nel caricamento delle destinazioni</div>;
  

const bounds: [LatLngTuple, LatLngTuple] = [
  [-85, -200], // sud-ovest
  [85, 200],   // nord-est
];

  return (
    <section className="w-full h-full py-8">
      <div className="max-w-10xl mx-auto px-4 lg:px-8">
          {/* testo sopra mappa + Searchbar */}
          <div className="flex flex-row flex-wrap items-center gap-4 mb-6">
            <div className="flex-1 min-w-[750px]">
              <h2 className="text-3xl font-bold">🌍 Dove navighiamo</h2>
              <p className="text-sm text-gray-600 mt-1">
                Clicca su un punto per scoprire le destinazioni.
              </p>
            </div>
            <div className="flex justify-end flex-shrink-0 flex-1 min-w-[300px] relative z-[1000]">
              <DestinationSearchbar onDataDestinationUpdate={handleDataDestinationUpdate} />
            </div>
          </div>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mappa */}
          <div className="flex-1 min-h-[600px] rounded-lg overflow-hidden shadow-md">
              <MapContainer
                center={center}
                zoom={3}
                minZoom={2}              
                scrollWheelZoom={false}
                style={{ height: "100%", minHeight: "800px", width: "100%" }}
                zoomControl={false}     
                maxBounds={bounds}      
                maxBoundsViscosity={1.0} 
              >
              <ZoomControl position="topright" />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {activeDestinations.map(dest => (
                <Marker
                  key={dest.id}
                  position={[dest.latitude, dest.longitude]}
                  eventHandlers={{ click: () => setSelected(dest) }}
                >
                  <Popup>
                    <div className="max-w-xs">

                      <h3 className="font-semibold">{dest.name}</h3>
                      
                      <p className="text-xs text-gray-600">{dest.continent}</p>
                      <img
                        src={dest.img_url ?? "/placeholder.png"}
                        alt={dest.name}
                        className="w-full h-28 object-cover rounded mt-2"
                      />
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Parte laterale */}
          <aside className="w-full lg:w-1/3">
            <div
              className={`bg-white rounded-lg shadow-md p-4 transition-all duration-300 ${
                selected ? "opacity-100 translate-y-0" : "opacity-80"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold">
                    {selected ? selected.name : "Seleziona una destinazione"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selected
                      ? selected.continent
                      : "Clicca su uno dei punti sulla mappa per vedere i dettagli."}
                  </p>
                </div>
                {selected && (
                  <button
                    onClick={() => setSelected(null)}
                    className="text-gray-400 hover:text-gray-700"
                    aria-label="Chiudi pannello"
                  >
                    ✕
                  </button>
                )}
              </div>

              {selected && (
                <>
                  <img
                    width="320"
                    height="180"
                    src={selected.img_url ?? "/placeholder.png"}
                    alt={selected.name}
                    className="w-full h-85 object-cover rounded-md mt-4"
                  />
                  <div className="mt-4 space-y-3">
                    {selected.itineraries.map(it => (
                      <div
                        key={it.id}
                        className="border rounded-md p-3 flex items-center justify-between hover:shadow-sm transition"
                      >
                        <div>
                          <h4 className="font-semibold">{it.name_itinerary}</h4>
                          <p className="text-sm text-gray-500">Dettagli itinerario</p>
                        </div>
                        <div className="text-right">
                          <Link to={`/itineraries/$itineraryId`} params={{ itineraryId: it.id }}
                            className="mt-2 inline-block px-3 py-1 text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded">
                           dettagli</Link>


                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {!selected && (
                <div className="mt-6 text-sm text-gray-600">
                  Nella mappa sono presenti solo le destinazioni attualmente disponibili
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
