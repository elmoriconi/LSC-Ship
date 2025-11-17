import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { shipDetailQuery } from "@/service/ship-admin";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StarIcon } from "lucide-react";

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
      title: "Ship Details"
    } 
  }
});

function RouteComponent() {
  const { shipId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(shipDetailQuery(shipId));

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Loading...</div>;
  if (error) return <div className="text-center py-10 text-red-500 font-semibold">Error: {(error as Error).message}</div>;

  return (
  <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="justify-center text-5xl font-extrabold tracking-wide drop-shadow-lg inline-flex items-center">
            {data.name_ship}{" "}({data.gradoconf}<StarIcon size={45}/>)
          </CardTitle>
            <CardDescription className="text-lg text-center text-white font-semibold mt-2 flex justify-center items-center gap-3">
              Status:{/*
              */}<span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  data.is_enabled
                    ? "bg-green-300 text-green-800"
                    : "bg-red-300 text-red-800"
                }`}
              >
                {data.is_enabled ? "Active" : "Inactive"}
              </span>
            </CardDescription>
        </CardHeader>
        <CardContent className="p-8 text-gray-700 dark:text-gray-200 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Associated Cruises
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
                        Type: <strong>{cruise.type_cruise}</strong>
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        Dates:{" "}
                        {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                        {new Date(cruise.date_end).toLocaleDateString()}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400">
                No associated cruises.
              </p>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Cabins
            </h2>

            {data.cabins && data.cabins.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {data.cabins.map((cabin: any) => (
                  <Card
                    key={cabin.id}
                    className="p-4 shadow-sm rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all text-sm"
                  >
                    <div className="flex flex-col gap-1.5 text-gray-700 dark:text-gray-200">
                      <p>
                        <strong>Cabin:</strong> {cabin.num}
                      </p>
                      <p>
                        <strong>Type:</strong> {cabin.type_cabin}
                      </p>
                      <p>
                        <strong>Places:</strong> {cabin.num_places}
                      </p>
                      <p>
                        <strong>Price:</strong> €{cabin.price.toFixed(2)}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400">
                No available cabins.
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="bg-gray-100 dark:bg-gray-900 text-center p-6">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            ID: <span className="font-semibold">{data.id}</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}