
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type CruiseSummary = {
  cruise_name: string;
  ship_name: string;
  itinerary_name: string;
  continent: string;
};

type Props = {
  data: CruiseSummary[] | undefined
  isLoading: boolean
  error: unknown
}

export function CruiseList ({ data, isLoading, error }: Props){
  
  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento dei dati</div>
  if (!data || data.length === 0) return <div>Nessun dato disponibile</div>

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-blue-800 text-center">RIEPILOGO CROCIERE</h1>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {data.map((cruise, index) => (
          <Card
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-lg transition-transform 
                       duration-300 hover:scale-[1.03] hover:shadow-2xl bg-gradient-to-br from-blue-100 to-cyan-100"
          >
          
            <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-30 blur-2xl pointer-events-none"></div>

            <CardHeader>
              <CardTitle className="text-xl text-blue-800 font-bold drop-shadow-md">{cruise.cruise_name}</CardTitle>
            </CardHeader>

            <CardContent className="text-gray-700">
              <p className="mb-2"><strong>Nave:</strong> {cruise.ship_name}</p>
              <p className="mb-2"><strong>Itinerario:</strong> {cruise.itinerary_name}</p>
              <p><strong>Continente:</strong> {cruise.continent}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
