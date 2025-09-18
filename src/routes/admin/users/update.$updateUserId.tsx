import { useAppForm } from "@/hooks/form";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { updateUserMutationOptions, userDetailQuery } from "@/service/user-admin";

import { useSuspenseQuery, useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/admin/users/update/$updateUserId")({
  loader: async ({ params, context }) => {
    const { updateUserId } = params;
    await context.queryClient.ensureQueryData(userDetailQuery(updateUserId));
    return { updateUserId };
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "User update"
    } }
});

export function RouteComponent() {
  const navigate = useNavigate();
  const { updateUserId } = Route.useLoaderData();
  const { data: user } = useSuspenseQuery(userDetailQuery(updateUserId));
  const mutation = useMutation(updateUserMutationOptions());

  const schema = z.object({
    email: z.string().email("Email non valida"),
    password: z.string().min(6, "Password almeno 6 caratteri"),
    type_user: z.enum(["admin", "marketing"]),
  });

  const form = useAppForm({
    defaultValues: {
      email: user.email ?? "",
      password: "",
      type_user: user.type_user ?? "admin",
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { user_id: updateUserId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users", updateUserId] });
            toast.success("Utente aggiornato con successo!");
            setTimeout(() => navigate({ to: "/admin/users" }), 2000);
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento");
          },
        }
      );
    },
  });

  return (
    <form
      className="p-6 flex flex-col h-full w-full"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <Card className="p-6 flex flex-col h-full w-full bg-white rounded-2xl shadow-lg border border-gray-200 transition-all hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="border-b border-gray-200 pb-4">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-600">
            Aggiorna Utente
          </CardTitle>
          <CardDescription className="text-center text-gray-600 mt-1">
            Modifica i campi dell'utente
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 mt-4">
          <form.AppField name="email">
            {(field) => (
              <div className="flex flex-col">
                <field.TextField label="Email" />
              </div>
            )}
          </form.AppField>

          <form.AppField name="password">
            {(field) => (
              <div className="flex flex-col">
                <field.TextField label="Password" type="password" />
              </div>
            )}
          </form.AppField>

          <form.AppField name="type_user">
            {(field) => (
              <div className="flex flex-col">
                <field.Select
                  label="Tipo utente"
                  values={[
                    { label: "Admin", value: "admin" },
                    { label: "Marketing", value: "marketing" },
                  ]}
                />
              </div>
            )}
          </form.AppField>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 mt-4">
          <form.AppForm>
            <form.SubscribeButton
              label="Aggiorna"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition disabled:opacity-50"
            />
          </form.AppForm>
        </CardFooter>
      </Card>
    </form>
  );
}

