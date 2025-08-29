import { createCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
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

export const Route = createFileRoute('/admin/cruises/create')({
  component: RouteComponent,
})

type newCruise = {
    ship_id: string
    itinerary_id: string
    name_cruise: string
    date_start: string
    date_end:  string
    type_cruise: "Per famiglia e bambini" | "Luna di miele tradizionale" | "Per famiglia" | "Luna di miele alternativa" | null
}

function RouteComponent() {
    const mutation = useMutation(createCruiseMutationOptions())

    const [formData, setFormData] = useState<newCruise>({
        name_cruise: '',
        date_start: '',
        date_end: '',
        type_cruise: null,
        ship_id: '',
        itinerary_id: ''
    })

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        mutation.mutate({ data: formData })
    }

    return (
        <form onSubmit={handleSubmit}  className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
          <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
                <CardHeader>
                    <CardTitle className="text-center text-2xl font-bold  text-blue-600">Crea Crociera</CardTitle>
                    <CardDescription className='text-center'>Compila tutti i campi per creare una nuova crociera</CardDescription>
                </CardHeader>

                <CardContent className="space-y-7">
                    <div>
                        <Label htmlFor="name_cruise" className='p-2'>Nome Crociera</Label>
                        <Input
                            id="name_cruise"
                            type="text"
                            name="name_cruise"
                            value={formData.name_cruise}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="date_start" className='p-2'>Data Inizio</Label>
                        <Input
                            id="date_start"
                            type="date"
                            name="date_start"
                            value={formData.date_start}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="date_end" className='p-2'>Data Fine</Label>
                        <Input
                            id="date_end"
                            type="date"
                            name="date_end"
                            value={formData.date_end}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="type_cruise" className='p-2'>Tipo Crociera</Label>
                        <Select
                            value={formData.type_cruise ?? ''}
                            onValueChange={value => setFormData(prev => ({ ...prev, type_cruise: value as newCruise["type_cruise"] }))}
                        >
                            <SelectTrigger>
                                <SelectValue className='p-2'placeholder="Seleziona tipo crociera" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Per famiglia e bambini">Per famiglia e bambini</SelectItem>
                                <SelectItem value="Luna di miele tradizionale">Luna di miele tradizionale</SelectItem>
                                <SelectItem value="Per famiglia">Per famiglia</SelectItem>
                                <SelectItem value="Luna di miele alternativa">Luna di miele alternativa</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label htmlFor="ship_id" className='p-2'>ID Nave</Label>
                        <Input
                            id="ship_id"
                            type="text"
                            name="ship_id"
                            value={formData.ship_id}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="itinerary_id" className='p-2'>ID Itinerario</Label>
                        <Input
                            id="itinerary_id"
                            type="text"
                            name="itinerary_id"
                            value={formData.itinerary_id}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </CardContent>

                <CardFooter className="flex flex-col space-y-2">
                    <Button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">Crea Crociera</Button>
                    {mutation.isError && <p className="text-red-600">Errore: {mutation.error?.message}</p>}
                    {mutation.isSuccess && <p className="text-green-600">Crociera creata con successo!</p>}
                </CardFooter>
            
        </Card>
        </form>
    )
}
