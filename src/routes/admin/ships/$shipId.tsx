import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { shipDetailQuery } from "@/service/ship-admin";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type DetailShip = {
  id: string;
  name_ship: string;
  gradoconf: number;
  is_enabled: boolean;
  cruises: {
    id: string;
    name_cruise: string;
    type_cruise: string;
    date_start: string;
    date_end: string;
  }[];
  cabins: {
    num: string;
    type_cabin: string;
    num_places: number;
    price: number;
  }[];
};

export const Route = createFileRoute("/admin/ships/$shipId")({
  loader: async ({ params, context }) => {
    const { shipId } = params;
    const query = shipDetailQuery(shipId);
    await context.queryClient.ensureQueryData(query);
    return { shipId };
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Ship details"
    } }
});

function RouteComponent() {
  const { shipId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(shipDetailQuery(shipId));

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error) return <div className="text-center py-10 text-red-500 font-semibold">Errore: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 space-y-6">
      
      <Card className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 transition-transform hover:scale-[1.01] hover:shadow-2xl overflow-hidden">
        
        <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 p-6 text-white">
          <CardTitle className="text-center text-3xl font-extrabold drop-shadow-lg">
            {data.name_ship} ({data.gradoconf}⭐)
          </CardTitle>
          <CardDescription className="text-center text-lg opacity-90">
            Stato: {data.is_enabled ? "Attiva" : "Disattivata"}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-6 p-6 text-gray-700 dark:text-gray-200">

          <div>
            <strong className="text-lg">Crociere sulla nave:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              {data.cruises.map((cruise : any) => (
                <li key={cruise.id} className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors">
                  <Link 
                    to={`/admin/cruises/$cruiseId`} 
                    params={{ cruiseId: cruise.id }} 
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {cruise.name_cruise}
                  </Link>{" "}
                  ({cruise.type_cruise}) – {new Date(cruise.date_start).toLocaleDateString()} → {new Date(cruise.date_end).toLocaleDateString()}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong className="text-lg">Cabine disponibili:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              {data.cabins.map((cabin : any, index: any) => (
                <li key={index} className="rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  {cabin.num} - {cabin.type_cabin} ({cabin.num_places} posti) - €{cabin.price.toFixed(2)}
                </li>
              ))}
            </ul>
          </div>

        </CardContent>

        <CardFooter className="bg-gray-50 dark:bg-gray-900 text-center p-4">
          <p className="w-full text-sm text-gray-500 dark:text-gray-400">ID Nave: {data.id}</p>
        </CardFooter>

      </Card>

    </div>
  );
}
