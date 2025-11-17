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

export function CruiseList({ data, isLoading, error }: Props) {
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading data</div>
  if (!data || data.length === 0) return <div>No available data</div>
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-blue-800 text-center p-6 pb-0">CRUISES OVERVIEW</h1>
      <div className="h-120 overflow-auto">
        <div className="grid grid-cols-2 grid-rows-2 py-6 gap-10 sm:grid-cols-1 md:grid-cols-2 overflow-hidden">
          {data.map((cruise) => (
            <Card
              key={cruise.cruise_name}
              className="relative rounded-2xl col-span-1 row-span-1 shadow-md hover:shadow-lg bg-gradient-to-br from-blue-100 to-cyan-100">
              <div className="absolute bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-30 blur-2xl"></div>
              <CardHeader className="-mb-3.5">
                <CardTitle className="text-xl text-blue-800 font-bold drop-shadow-md">{cruise.cruise_name}</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-700">
                <p><strong>Ship:</strong> {cruise.ship_name}</p>
                <p><strong>Itinerary:</strong> {cruise.itinerary_name}</p>
                <p><strong>Continent:</strong> {cruise.continent}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
