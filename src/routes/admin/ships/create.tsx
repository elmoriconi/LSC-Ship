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
      staticData: {
    bread: {
      title: "Ship create"
    } }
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
        toast.success("Nave creata con successo!")
        setTimeout(() => { navigate({ to: "/admin/ships" })}, 2000)
      },
      onError: () => toast.error("Si è verificato un errore durante la creazione della nave"),
    })
  }

  const inputClass = "p-3 rounded-xl border border-gray-300 shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-400"
  const wrapperClass = "flex flex-col space-y-2 relative"

  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full">
      <Card className="p-8 flex flex-col h-full w-full shadow-2xl rounded-3xl bg-white border border-gray-100 transition-transform hover:scale-[1.01] hover:shadow-3xl">

        <CardHeader className="mb-6">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-700 tracking-wide">
            Crea Nave
          </CardTitle>
          <CardDescription className='text-center text-gray-500'>
            Compila tutti i campi per creare una nuova nave
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className={wrapperClass}>
            <Label htmlFor="name_ship" className="text-gray-700 font-medium mb-2">Nome Nave</Label>
            <Input
              id="name_ship"
              type="text"
              name="name_ship"
              value={formData.name_ship}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div className={wrapperClass}>
            <Label htmlFor="gradoconf" className="text-gray-700 font-medium mb-2">Confort</Label>
            <Select
              aria-label="Confort" //per collegarlo alla label sopra
              value={formData.gradoconf ?? ''}
              onValueChange={value => setFormData(prev => ({ ...prev, gradoconf: value as newShip["gradoconf"] }))}
            >
              <SelectTrigger className={`${inputClass} w-full`}>
                <SelectValue placeholder="Seleziona grado comfort" />
              </SelectTrigger>
              <SelectContent className="rounded-xl shadow-md">
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
                <SelectItem value="3">3</SelectItem>
                <SelectItem value="4">4</SelectItem>
                <SelectItem value="5">5</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-3 mt-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Crea Nave
          </Button>

          {mutation.isError && (
            <p className="text-red-600 text-center font-medium">{mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-green-600 text-center font-medium">Nave creata con successo!</p>
          )}
        </CardFooter>

      </Card>
    </form>
  )
}
