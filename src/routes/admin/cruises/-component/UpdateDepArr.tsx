import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { Label } from "@/components/ui/label";
import { addDestinationMutationOptions, delDestinationMutationOptions, depArrQuery } from "@/service/cruise-admin-service";

interface Destination {
  id: string;
  name_destination: string;
}


interface Itinerary {
  id: string;
  name_itinerary: string;
  destinations: Destination[];
}

interface UpdateDepArrProps {
  updateCruiseId: string;
  itinerary_id: string;
  itiList: Itinerary[];
}

export function UpdateDepArr({ updateCruiseId, itinerary_id, itiList }: UpdateDepArrProps) {

  const { data: depArrList } = useSuspenseQuery(depArrQuery(updateCruiseId));
  const mutationAdd = useMutation(addDestinationMutationOptions());
  const mutationRemove = useMutation(delDestinationMutationOptions());

  const depArrListSafe = depArrList ?? [];

  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [datesMap, setDatesMap] = useState<Record<string, { arrive: string; departure: string }>>({});

  // --- itinerary selezionato ---
  const selectedItinerary = itiList.find(it => it.id === itinerary_id);

  useEffect(() => {
    if (!selectedItinerary) return;
    const initDates: Record<string, { arrive: string; departure: string }> = {};
    selectedItinerary.destinations.forEach(dest => {
      initDates[dest.id] = {
        arrive: new Date().toISOString().substring(0, 16),
        departure: new Date(Date.now() + 86400000).toISOString().substring(0, 16),
      };
    });
    setDatesMap(initDates);
  }, [selectedItinerary]);

  if (!selectedItinerary) return null;

  const toggleDestination = (id: string) => {
    setSelectedDestinations(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const handleRemoveDepArr = (deparrId: string) => {
    const data = [{ deparr_id: deparrId }];
    mutationRemove.mutate(
      { cruise_id: updateCruiseId, data },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: ['depArr', updateCruiseId] }) }
    );
  };

  const handleAddDestinations = () => {
    const data = selectedDestinations.map(id => ({
      arrive: new Date(datesMap[id].arrive).toISOString(),
      departure: new Date(datesMap[id].departure).toISOString(),
      destination_id: id,
    }));
    mutationAdd.mutate(
      { cruise_id: updateCruiseId, data },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: ['depArr', updateCruiseId] }) }
    );
    setSelectedDestinations([]);
  };

  const getDestinationName = (id: string) =>
    selectedItinerary.destinations.find(d => d.id === id)?.name_destination || "Unknown";

return (
  <Card className="shadow-none border-0 bg-transparent pl-4 pr-0 py-0">
    <CardHeader className="p-0 mb-2">
      <CardTitle className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">Destinations</CardTitle>
    </CardHeader>
    <CardContent className="p-0 grid grid-cols-[1fr_1fr_1fr] gap-4">
      {/* --- COLONNA 1: Destinazioni correnti --- */}
      <div className="space-y-2 px-3">
        <h4 className=" font-medium text-gray-600 dark:text-gray-400">Current Destinations</h4>
        {depArrListSafe.length > 0 ? (
        <ul className="space-y-1 mt-5">
            {/* @ts-ignore */}
            {depArrListSafe.map(dep => (
              <li key={dep.id} className="flex justify-between items-center py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                <div className="flex flex-col ">
                  <span className="font-medium">{dep.name_destination}</span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {new Date(dep.arrive).toLocaleDateString()} → {new Date(dep.departure).toLocaleDateString()}
                  </span>
                </div>
                <Button type="button" size="sm" onClick={() => handleRemoveDepArr(dep.id)}
                  className="bg-red-600 cursor-pointer text-white px-2 py-1 rounded hover:bg-red-700 transition">❌</Button>
              </li>
            ))}
          </ul>
        ) : <p className="text-xs text-gray-500 dark:text-gray-400">No destinations yet.</p>}
      </div>

      {/* --- COLONNA 2 --- */}
      <div className="space-y-2 border-l border-gray-200 px-3">
        <h4 className=" font-medium text-gray-600 dark:text-gray-400 mb-1">Available Destinations</h4>
        <ul className="space-y-1 mt-5">

          {selectedItinerary.destinations
            .filter(dest => !depArrListSafe.some((dep: any) => dep.destination?.id === dest.id))
            .map(dest => (
              <li key={dest.id} className="flex  justify-between items-center px-2 py-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                <span>{dest.name_destination}</span>
                <Button type="button" size="sm" onClick={() => toggleDestination(dest.id)}
                  className={`text-white px-2 py-1 rounded cursor-pointer ${selectedDestinations.includes(dest.id) ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} transition`}>
                  {selectedDestinations.includes(dest.id) ? "✓" : "+"}
                </Button>
              </li>
            ))}
        </ul>
      </div>

      {/* --- COLONNA 3 --- */}
      <div className="space-y-2 border-l border-gray-200 px-3">
        <h4 className="font-medium text-gray-600 dark:text-gray-400 ">Selected Destinations</h4>
        {selectedDestinations.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400">No destination selected.</p>
        ) : (
          <ul className="space-y-1 mt-5">
            {selectedDestinations.map(id => {
              const date = datesMap[id];
              return (
                <li key={id} className="flex flex-col px-2 py-2  rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                  <div className="inline-flex items-center gap-5">
                    <span className="font-medium">{getDestinationName(id)}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => toggleDestination(id)}
                      className="self-start bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700 transition cursor-pointer"
                    >
                      ❌
                    </Button>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <div className="inline-flex items-center">
                      <Label className="text-gray-500 dark:text-gray-400">Arrival:</Label>
                      <input
                        type="datetime-local"
                        value={date?.arrive || ""}
                        onChange={e =>
                          setDatesMap(prev => ({ ...prev, [id]: { ...prev[id], arrive: e.target.value } }))
                        }
                        className="ml-7 border rounded px-1 w-50 cursor-pointer"
                      />
                    </div>
                    <div className="inline-flex items-center">
                      <Label className="text-gray-500 dark:text-gray-400">Departure:</Label>
                      <input
                        type="datetime-local"
                        value={date?.departure || ""}
                        onChange={e =>
                          setDatesMap(prev => ({ ...prev, [id]: { ...prev[id], departure: e.target.value } }))
                        }
                        className="ml-1 border rounded px-1 w-50 cursor-pointer"
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <Button
          type="button"
          className="mt-2 w-full bg-blue-600 text-white py-1.5 text-sm rounded-md hover:bg-blue-700 transition cursor-pointer"
          onClick={handleAddDestinations}
        >
          Add Selected Destinations
        </Button>
      </div>

    </CardContent>

    <CardFooter className="p-0" />
  </Card>
);

}

