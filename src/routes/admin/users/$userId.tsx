import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { userDetailQuery } from "@/service/user-admin";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type UserDetail = {
  id: string;
  email: string;
  type_user: "user" | "admin" | "marketing";
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export const Route = createFileRoute("/admin/users/$userId")({
  loader: async ({ params, context }) => {
    const { userId } = params;
    const query = userDetailQuery(userId);
    await context.queryClient.ensureQueryData(query);
    return { userId };
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "User details"
    } }
});

function RouteComponent() {
  const { userId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(userDetailQuery(userId));

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error) return <div className="text-center py-10 text-red-600 font-semibold">Errore: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full">
      <Card className="max-w-4xl mx-auto shadow-xl border border-gray-200 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        
        <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 text-white p-6">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
            {data.email}
          </CardTitle>
          <CardDescription className="text-center text-lg opacity-90">
            Dettagli utente
          </CardDescription>

          <div className="flex justify-center items-center gap-4 mt-4">
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data.type_user === "admin"
                ? "bg-blue-100 text-blue-800"
                : data.type_user === "marketing"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-gray-100 text-gray-800"
            }`}>
              {data.type_user.toUpperCase()}
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data.is_enabled ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}>
              {data.is_enabled ? "Attivo" : "Disattivato"}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-6 text-gray-700">
          <div>
            <strong>Dettagli utente:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"><strong>ID: </strong> {data.id}</li>
              <li className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"><strong>Creato il:</strong> {new Date(data.created_at).toLocaleString()}</li>
              <li className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"><strong>Aggiornato il:</strong> {new Date(data.updated_at).toLocaleString()}</li>
            </ul>
          </div>
        </CardContent>

        <CardFooter className="bg-gray-50 text-center p-4">
          <p className="w-full text-sm text-gray-500">ID Utente: {data.id}</p>
        </CardFooter>
      </Card>
    </div>
  );
}
