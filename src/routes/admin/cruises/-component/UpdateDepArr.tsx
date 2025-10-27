import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


interface UpdateDesArrProps {
  updateCruiseId: string;
  itinerary_id: string;
    itiList: any[]; // lista di tutti gli itinerari
}

export function UpdateDesArr({ updateCruiseId, itinerary_id, itiList }: UpdateDesArrProps) {
//dep arr (con nome destinazione)
//add_destination
//remove destination




//lista destinazioni per itinerario
  if (!itinerary_id) return null; // niente da mostrare se non selezionato
  const selectedItinerary = itiList.find(it => it.id === itinerary_id);
  if (!selectedItinerary) return null;
  return (
    <div>
     <h3 className="px-6 text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Dettagli Destinazioni Itinerario
              </h3>
    <Card className=" w-full max-w-2xl gap-4  border-0  rounded-xl ">
      <CardHeader>
        <CardTitle className='text-blue-600'>Destinazioni {selectedItinerary.name_itinerary}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-6">
          {/* @ts-ignore */}
          {selectedItinerary.destinations.map(dest  => (
            <li key={dest.id}>{dest.name_destination}</li>
          ))}
        </ul>
      </CardContent>
    </Card>

    </div>
  )
}