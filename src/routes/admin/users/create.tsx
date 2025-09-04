import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { createUserMutationOptions } from "@/service/user-admin";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users/create")({
  component: RouteComponent,
});

type NewUser = {
  email: string;
  password: string;
  type_user: "admin" | "marketing" | null;
};

function RouteComponent() {
  const mutation = useMutation(createUserMutationOptions());
  const navigate = useNavigate();

  const [formData, setFormData] = useState<NewUser>({
    email: "",
    password: "",
    type_user: null,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.type_user) {
      toast.error("Seleziona il tipo utente");
      return;
    }

    mutation.mutate(
      { data: formData },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["users"] });
          toast.success("Utente creato con successo!");
          setTimeout(() => {
            navigate({ to: "/admin/users" });
          }, 2000);
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 flex flex-col h-full w-full dark:bg-gray-900" >
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            Crea Utente
          </CardTitle>
          <CardDescription className="text-center">
            Compila tutti i campi per creare un nuovo utente
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7">
          <div>
            <Label htmlFor="email" className="p-2">Email</Label>
            <Input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required/>
          </div>

          
          <div>
            <Label htmlFor="password" className="p-2">Password</Label>
            <Input id="password" type="password" name="password" value={formData.password} onChange={handleChange} required/>
          </div>

          <div>
            <Label htmlFor="type_user" className="p-2">Tipo utente</Label>
            <Select
              value={formData.type_user ?? ""}
              onValueChange={(value) =>
                setFormData((prev) => ({
                  ...prev,
                  type_user: value as NewUser["type_user"],
                }))
              }>
              <SelectTrigger>
                <SelectValue placeholder="---" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2">
          <Button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
            Crea Utente
          </Button>

          {mutation.isError && (
            <p className="text-red-600">Errore: {mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-blue-600">Utente creato con successo!</p>
          )}
        </CardFooter>
      </Card>
    </form>
  );
}
