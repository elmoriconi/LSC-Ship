import { useQuery } from "@tanstack/react-query";
import { createFileRoute} from "@tanstack/react-router";
import { userDetailQuery } from "@/service/user-admin";

import {
  Card,
  CardContent,
  CardDescription,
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
});

function RouteComponent() {
  const { userId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(userDetailQuery(userId));

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="flex flex-col items-center gap-5">
         
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            {data.email}
          </CardTitle>

          <div className="flex items-center gap-4">
            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                data.type_user === "admin"
                  ? "bg-blue-100 text-blue-800": data.type_user === "marketing"
                  ? "bg-yellow-100 text-yellow-800": "bg-blue-100 text-blue-800" }`}>
              {data.type_user.toUpperCase()}
            </div>
            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                data.is_enabled ? "bg-blue-100 text-blue-800" : "bg-red-100 text-red-800"}`}>
              {data.is_enabled ? "Attivo" : "Disattivato"}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 mt-6">
          <div>
            <strong>Dettagli utente:</strong>
            <ul className="list-disc list-inside mt-2">
              <li className="p-3">ID: {data.id}</li>
              <li className="p-3">Creato il: {new Date(data.created_at).toLocaleString()}</li>
              <li className="p-3">Aggiornato il: {new Date(data.updated_at).toLocaleString()}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



