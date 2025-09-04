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

import { createShipMutationOptions } from '@/service/ship-admin'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { toast } from 'sonner'

export const Route = createFileRoute('/admin/ships/create')({
  component: RouteComponent,
})

type newShip = {
  name_ship: string
  gradoconf: "1" | "2"| "3" | "4" | "5" |  null
}

function RouteComponent() {
  const mutation = useMutation(createShipMutationOptions())
  const navigate = useNavigate()

  const [formData, setFormData] = useState<newShip>({
    name_ship: '',
    gradoconf: null,
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    mutation.mutate({ data: formData }, {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ships'] })
            toast.success("Nave aggiornata con successo!")
            setTimeout(() => { navigate({ to: "/admin/ships" })}, 2000)
           
          },
    })
  }


  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">Crea Nave</CardTitle>
          <CardDescription className="text-center">
            Compila tutti i campi per creare una nuova nave
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7">
          <div>
            <Label htmlFor="name_ship" className="p-2">Nome nave</Label>
            <Input id="name_ship" type="text" name="name_ship" value={formData.name_ship}onChange={handleChange}required/>
        </div>

          <div>
            <Label htmlFor="gradoconf" className="p-2">Confort</Label>
            <Select
              value={formData.gradoconf ?? ''}
              onValueChange={value => setFormData(prev => ({
                ...prev,
                gradoconf: value as newShip["gradoconf"]
              }))} >
              <SelectTrigger>
                <SelectValue placeholder="---" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-2">
          <Button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            Crea Nave
          </Button>
          {mutation.isError && (
            <p className="text-red-600">Errore: {mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-blue-600">Nave creata con successo!</p>
          )}
        </CardFooter>
      </Card>
    </form>
  )
}
