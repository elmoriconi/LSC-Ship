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
  staticData: {
    bread: {
      title: "Destination create",
    },
  },
})

type newDestination = {
  name_destination: string
  continent: string
  latitude: number
  longitude: number
  type_destination: "Divertente" | "Romantica" | null
}

function RouteComponent() {
  const mutation = useMutation(createDestinationMutationOptions())
  const navigate = useNavigate()

  const [formData, setFormData] = useState<newDestination>({
    name_destination: '',
    continent: '',
    latitude: 0,
    longitude: 0,
    type_destination: null,
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === "latitude" || name === "longitude" ? parseFloat(value) : value,
    }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.latitude || !formData.longitude) {
      toast.error("Inserisci coordinate valide (latitudine e longitudine)")
      return
    }

    mutation.mutate({ data: formData }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['destinations'] })
        toast.success("Destinazione creata con successo!")
        setTimeout(() => { navigate({ to: "/admin/destinations" }) }, 2000)
      },
    })
  }

  const inputClass = "p-3 rounded-xl border border-gray-300 transition-all shadow-sm hover:shadow-md focus:outline-none"
  const wrapperClass = "flex flex-col space-y-3 relative"

  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full">
      <Card className="p-8 flex flex-col h-full w-full shadow-2xl rounded-3xl bg-white border border-gray-100 transition-transform hover:scale-[1.01] hover:shadow-3xl">
        <CardHeader className="mb-6">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-700 tracking-wide">
            Crea Destinazione
          </CardTitle>
          <CardDescription className='text-center text-gray-500'>
            Compila tutti i campi per creare una nuova destinazione
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* Nome destinazione */}
          <div className={wrapperClass}>
            <Label htmlFor="name_destination" className="text-gray-700 font-medium mb-2">
              Nome Destinazione
            </Label>
            <Input
              id="name_destination"
              type="text"
              name="name_destination"
              value={formData.name_destination}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          {/* Continente */}
          <div className={wrapperClass}>
            <Label htmlFor="continent" className="text-gray-700 font-medium mb-2">
              Continente
            </Label>
            <Input
              id="continent"
              type="text"
              name="continent"
              value={formData.continent}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          {/* Latitudine */}
          <div className={wrapperClass}>
            <Label htmlFor="latitude" className="text-gray-700 font-medium mb-2">
              Latitudine
            </Label>
            <Input
              id="latitude"
              type="number"
              step="any"
              name="latitude"
              value={formData.latitude}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          {/* Longitudine */}
          <div className={wrapperClass}>
            <Label htmlFor="longitude" className="text-gray-700 font-medium mb-2">
              Longitudine
            </Label>
            <Input
              id="longitude"
              type="number"
              step="any"
              name="longitude"
              value={formData.longitude}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          {/* Tipo destinazione */}
          <div className={wrapperClass}>
            <Label htmlFor="type_destination" className="text-gray-700 font-medium mb-2">
              Tipo Destinazione
            </Label>
            <Select
              value={formData.type_destination ?? ''}
              onValueChange={value => setFormData(prev => ({ ...prev, type_destination: value as newDestination["type_destination"] }))}
            >
              <SelectTrigger className="p-3 rounded-xl border border-gray-300 hover:shadow-sm transition-shadow w-full">
                <SelectValue placeholder="Seleziona tipo destinazione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Divertente">Divertente</SelectItem>
                <SelectItem value="Romantica">Romantica</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </CardContent>

        <CardFooter className="flex flex-col space-y-3 mt-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Crea Destinazione
          </Button>

          {mutation.isError && (
            <p className="text-red-600 text-center font-medium">{mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-green-600 text-center font-medium">Destinazione creata con successo!</p>
          )}
        </CardFooter>
      </Card>
    </form>
  )
}
