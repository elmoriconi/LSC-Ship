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
      const dataToSubmit = { ...value };

      mutation.mutate(
        { user_id: updateUserId, data: dataToSubmit },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users", updateUserId] });
            toast.success("Utente aggiornato con successo!");
            setTimeout(() => {
              navigate({ to: "/admin/users" });
            }, 2000);
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento");
          },
        }
      );
    },
  });

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            Aggiorna Utente
          </CardTitle>
          <CardDescription className="text-center">
            Modifica i campi dell'utente
          </CardDescription>
        </CardHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-6">
          
          <CardContent className="space-y-2">
            <form.AppField name="email">
              {(field) => <field.TextField label="Email" />}
            </form.AppField>
          </CardContent>

          <CardContent className="space-y-2">
            <form.AppField name="password">
              {(field) => <field.TextField label="Password" type="password" />}
            </form.AppField>
          </CardContent>

          <CardContent className="space-y-2">
            <form.AppField name="type_user">
              {(field) => (
                <field.Select
                  label="Tipo utente"
                  values={[
                    { label: "Admin", value: "admin" },
                    { label: "Marketing", value: "marketing" },
                  ]}
                />
              )}
            </form.AppField>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 mt-4">
            <form.AppForm>
              <form.SubscribeButton className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50" label="Aggiorna"/>
            </form.AppForm>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
