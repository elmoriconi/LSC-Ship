import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createUserMutationOptions } from "@/service/user-admin";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users/create")({
  component: RouteComponent,
  staticData: {
    bread: {
      title: "User create",
    },
  },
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

  const inputClass = "p-3 rounded-xl border border-gray-300 shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400";
  const wrapperClass = "flex flex-col space-y-3 relative";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.type_user) {
      toast.error("Select user type");
      return;
    }

    mutation.mutate(
      { data: formData },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["users"] });
          toast.success("User created successfully!");
          setTimeout(() => navigate({ to: "/admin/users" }), 2000);
        },
      }
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full">
      <Card className="p-8 flex flex-col h-full w-full shadow-2xl rounded-3xl bg-white border border-gray-100 transition-transform hover:scale-[1.01] hover:shadow-3xl">
        
        <CardHeader className="mb-6">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-700 tracking-wide">
            New User
          </CardTitle>
          <CardDescription className="text-center text-gray-500">
            The following fields are required, make sure to fill them all.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className={wrapperClass}>
            <Label htmlFor="email" className="text-gray-700 font-medium mb-2">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div className={wrapperClass}>
            <Label htmlFor="password" className="text-gray-700 font-medium mb-2">Password</Label>
            <Input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div className={wrapperClass}>
            <Label htmlFor="type_user" className="text-gray-700 font-medium mb-2">Type</Label>
            <Select
              aria-label="User Type"
              value={formData.type_user ?? ""}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, type_user: value as NewUser["type_user"] }))
              }
            >
              <SelectTrigger className="p-3 rounded-xl cursor-pointer border border-gray-300 hover:shadow-sm transition-shadow w-full">
                <SelectValue placeholder="Seleziona tipo utente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-3 mt-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r cursor-pointer from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Create User
          </Button>

          {mutation.isError && (
            <p className="text-red-600 text-center font-medium">{mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-green-600 text-center font-medium">User created successfully!</p>
          )}
        </CardFooter>
      </Card>
    </form>
  );
}
