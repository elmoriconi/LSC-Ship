import { useMutation } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { createDestinationMutationOptions } from '@/service/destination-admin'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { toast } from 'sonner'

export const Route = createFileRoute('/admin/destinations/create')({
  component: RouteComponent,
})

type newDestination = {
  name_destination: string
  continent: string
  type_destination: "Divertente" | "Romantica" | null
}

function RouteComponent() {
  const mutation = useMutation(createDestinationMutationOptions())
  const navigate = useNavigate()
  const [formData, setFormData] = useState<newDestination>({
    name_destination: '',
    continent: '',
    type_destination: null,
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    mutation.mutate({ data: formData } , {
                onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['destinations'] })
            toast.success("Destinazione aggiornata con successo!")
            setTimeout(() => { navigate({ to: "/admin/destinations" })}, 2000)
           
          },
    })
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">Crea Destinazione</CardTitle>
          <CardDescription className="text-center">
            Compila tutti i campi per creare una nuova destinazione
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7">
          <div>
            <Label htmlFor="name_destination" className="p-2">Nome Destinazione</Label>
            <Input id="name_destination" type="text" name="name_destination" value={formData.name_destination}onChange={handleChange}required/>
        </div>

          <div>
            <Label htmlFor="continent" className="p-2">Continente</Label>
            <Input id="continent"type="text"name="continent"value={formData.continent}onChange={handleChange}required/>
          </div>

          <div>
            <Label htmlFor="type_destination" className="p-2">Tipo Destinazione</Label>
            <Select
              value={formData.type_destination ?? ''}
              onValueChange={value => setFormData(prev => ({
                ...prev,
                type_destination: value as newDestination["type_destination"]
              }))}>
              <SelectTrigger>
                <SelectValue placeholder="Seleziona tipo destinazione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Divertente">Divertente</SelectItem>
                <SelectItem value="Romantica">Romantica</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2">
          <Button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
            Crea Destinazione
          </Button>
          {mutation.isError && (
            <p className="text-red-600">Errore: {mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-blue-600">Destinazione creata con successo!</p>
          )}
        </CardFooter>
      </Card>
    </form>
  )
}
