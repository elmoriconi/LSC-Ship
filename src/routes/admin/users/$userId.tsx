import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { userDetailQuery } from "@/service/user-admin";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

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
      title: "User Details"
    } 
  }
});

function RouteComponent() {
  const { userId } = Route.useLoaderData();
  const { data, isLoading, error } = useQuery(userDetailQuery(userId));

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error) return <div className="text-center py-10 text-red-600 font-semibold">Errore: {(error as Error).message}</div>;

  function TypeUser(type_user: string) {
    switch (type_user) {
      case "marketing":
        return (
          <div className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-300 text-yellow-800">
            {type_user.toUpperCase()}
          </div>
        );
      default:
        return (
          <div className="px-3 py-1 rounded-full text-sm font-semibold bg-sky-300 text-blue-800">
            {type_user.toUpperCase()}
          </div>
        );
    }
  }

  return (
    <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
           {data.email}
          </CardTitle>
          <CardDescription className="text-center text-2xl text-white font-semibold mt-2">
            User Details
          </CardDescription>

          <div className="flex justify-center items-center gap-4 mt-4">
            {TypeUser(data.type_user)}
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data.is_enabled ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}>
              {data.is_enabled ? "Active" : "Inactive"}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-6 text-gray-700">
          <div>
            <strong>User Details:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
             <li className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"><strong>Created:</strong> {new Date(data.created_at).toLocaleString()}</li>
              <li className="px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"><strong>Updated:</strong> {new Date(data.updated_at).toLocaleString()}</li>
            </ul>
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
