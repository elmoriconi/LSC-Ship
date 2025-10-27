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
    <Card className="max-w-6xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 transition-transform hover:scale-[1.01] hover:shadow-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 p-6 text-white text-center">
        <CardTitle className="text-3xl font-extrabold tracking-wide drop-shadow-lg">
          {data.name_ship} ({data.gradoconf}⭐)
        </CardTitle>
        <CardDescription className="text-lg opacity-90 mt-1">
          Stato:{" "}
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data.is_enabled
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {data.is_enabled ? "Attiva" : "Disattivata"}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="p-8 text-gray-700 dark:text-gray-200 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
            Crociere sulla nave
          </h2>

          {data.cruises && data.cruises.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {data.cruises.map((cruise: any) => (
                <Card
                  key={cruise.id}
                  className="p-4 shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all flex flex-col justify-between text-sm"
                >
                  <div className="flex flex-col gap-1.5">
                    <Link
                      to={`/admin/cruises/$cruiseId`}
                      params={{ cruiseId: cruise.id }}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-base"
                    >
                      {cruise.name_cruise}
                    </Link>
                    <p className="text-gray-600 dark:text-gray-300">
                      Tipo: <strong>{cruise.type_cruise}</strong>
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Periodo:{" "}
                      {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                      {new Date(cruise.date_end).toLocaleDateString()}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">
              Nessuna crociera associata a questa nave.
            </p>
          )}
        </div>
        <div>
          <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
            Cabine disponibili
          </h2>

          {data.cabins && data.cabins.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {data.cabins.map((cabin: any, index: number) => (
                <Card
                  key={index}
                  className="p-4 shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all text-sm"
                >
                  <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
                    <p>
                      <strong>Cabina:</strong> {cabin.num}
                    </p>
                    <p>
                      <strong>Tipo:</strong> {cabin.type_cabin}
                    </p>
                    <p>
                      <strong>Posti:</strong> {cabin.num_places}
                    </p>
                    <p>
                      <strong>Prezzo:</strong> €{cabin.price.toFixed(2)}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">
              Nessuna cabina disponibile.
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="bg-gray-50 dark:bg-gray-900 text-center p-4">
        <p className="w-full text-sm text-gray-500 dark:text-gray-400">
          ID Nave: {data.id}
        </p>
      </CardFooter>
    </Card>
  </div>
);

}
