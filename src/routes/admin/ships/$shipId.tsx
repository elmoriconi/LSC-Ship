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
});

function RouteComponent() {
  const { shipId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(shipDetailQuery(shipId));

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            {data.name_ship} ({data.gradoconf}⭐)
          </CardTitle>
          <CardDescription className="text-center">
            Stato: {data.is_enabled ? "Attiva" : "Disattivata"}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div>
            <strong>Crociere sulla nave:</strong>
            <ul className="list-disc list-inside">
              {data.cruises.map((cruise : any) => (
                <li key={cruise.id}>
                  <Link to={`/admin/cruises/$cruiseId`} params={{ cruiseId: cruise.id }} className="text-blue-600 hover:underline">
                    {cruise.name_cruise}
                  </Link>{" "}
                  ({cruise.type_cruise}) -{" "}
                  {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                  {new Date(cruise.date_end).toLocaleDateString()}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Cabine disponibili:</strong>
            <ul className="list-disc list-inside">
              {data.cabins.map((cabin : any, index: any) => (
                <li key={index}>
                  {cabin.num} - {cabin.type_cabin} ({cabin.num_places} posti) - €
                  {cabin.price.toFixed(2)}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter>
          <p className="text-center w-full text-sm text-gray-500">
            ID Nave: {data.id}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
