import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog"

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from "@/components/ui/select"

import {
  createCabinMutationOptions,
  updateCabinMutationOptions,
  deleteCabinMutationOptions,
  shipListCabins
} from '@/service/cabin-admin'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { toast } from 'sonner'

type NewCabin = {
  num: string
  ship_id: string
  type_cabin: 'singola' | 'doppia' | 'famigliare'
  num_places: number
  price: number
}

export function FormCabin({ updateShipId }: { updateShipId: string }) {
  const createMutation = useMutation(createCabinMutationOptions())
  const updateMutation = useMutation(updateCabinMutationOptions())
  const deleteMutation = useMutation(deleteCabinMutationOptions())
  const { data, isLoading, error } = useQuery(shipListCabins(updateShipId))

  const [formData, setFormData] = useState<NewCabin>({
    num: '',
    ship_id: updateShipId,
    type_cabin: 'singola',
    num_places: 1,
    price: 0,
  })

  //per modifica cabina
  const [editCabin, setEditCabin] = useState<any | null>(null)

  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore: {(error as Error).message}</div>

  const listCabins = data?.cabins ?? []

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === "num_places" ? parseInt(value) : name === "price" ? parseFloat(value) : value
    }))
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.num.trim()) return

    try {
      createMutation.mutate({ data: formData }, {
        onSuccess: () => {
          queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
          toast.success("Cabina creata con successo!")
          setFormData({ num: '', ship_id: updateShipId, type_cabin: 'singola', num_places: 1, price: 0 })
        } }
      )
} catch (err: any) {
      toast.error(err?.message ?? "Errore durante la creazione")
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!editCabin) return
    try {
      updateMutation.mutate({
        cabin_id: editCabin.id,
        data: editCabin,
      },{
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
            toast.success("Cabina aggiornata con successo!")
            setEditCabin(null)
        },
      })
    } catch (err: any) {
      toast.error(err?.message ?? "Errore durante l'aggiornamento")
    }
  }

  async function handleDelete(cabin_id: string) {
    if (confirm("Vuoi davvero eliminare questa cabina?")) {
      try {
        deleteMutation.mutate({ cabin_id }, {
            onSuccess: () => {
              queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
              toast.success("Cabina eliminata con successo!")
            },
  
        })
        
      } catch (err: any) {
        toast.error(err?.message ?? "Errore durante l'eliminazione")
      }
    }
  }

  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-blue-600">
          Gestione Cabine
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-blue-600">Lista Cabine</h3>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 text-white hover:bg-blue-700">
                Aggiungi Cabina
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <form onSubmit={handleCreate}>
                <DialogHeader>
                <DialogTitle >Nuova Cabina</DialogTitle>
                  <DialogDescription>Inserisci i dettagli della nuova cabina.</DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 mt-2">
                  <div className="flex flex-col space-y-1">
                    <Label>Numero Cabina <span className='text-sm text-gray-500'>max 5 caratteri </span></Label>
                    <Input name="num" value={formData.num} onChange={handleChange} />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <Label>Tipo Cabina</Label>
                    <Select value={formData.type_cabin} onValueChange={(value) =>
                      setFormData(prev => ({ ...prev, type_cabin: value as 'singola' | 'doppia' | 'famigliare' }))
                    }>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="singola">Singola</SelectItem>
                        <SelectItem value="doppia">Doppia</SelectItem>
                        <SelectItem value="famigliare">Famigliare</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <Label>Posti</Label>
                    <Input name="num_places" type="number" min={1} max={5} value={formData.num_places} onChange={handleChange} />
                  </div>

                  <div className="flex flex-col space-y-1">
                    <Label>Prezzo</Label>
                    <Input name="price" type="number" step="0.01" min={0} value={formData.price} onChange={handleChange} />
                  </div>
                </div>

                <DialogFooter className="mt-4 flex justify-end gap-2">
                  <DialogClose asChild><Button variant="outline">Annulla</Button></DialogClose>
                  <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700">Crea</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <ul className="space-y-2">
          {listCabins.map((cabin: any, index: number) => (
            <li key={cabin.id} className={`flex items-center p-2 rounded ${index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}`}>
              <div className="flex-1 space-x-4">
                <span className="font-semibold">#{cabin.num}</span>
                <span>{cabin.type_cabin}</span>
                <span>{cabin.num_places} posti</span>
                <span>€{cabin.price}</span>
                <span className="ml-2 text-sm text-gray-500">
                  ({cabin.is_enabled ? "✅ attivo" : "❌ disattivo"})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Dialog open={editCabin?.id === cabin.id} onOpenChange={(open) => !open && setEditCabin(null)}>
                  <DialogTrigger asChild>
                    <Button variant="outline" onClick={() => setEditCabin(cabin)}>Modifica</Button>
                  </DialogTrigger>
                  {editCabin?.id === cabin.id && (
                    <DialogContent className="sm:max-w-[500px]">
                      <form onSubmit={handleUpdate}>
                        <DialogHeader>
                          <DialogTitle>Modifica Cabina</DialogTitle>
                        </DialogHeader>

                        <div className="grid gap-4 mt-2">
                          <div className="flex flex-col space-y-1">
                            <Label>Numero Cabina</Label>
                            <Input value={editCabin.num} onChange={(e) => setEditCabin((prev: any) => ({ ...prev, num: e.target.value }))} />
                          </div>

                          <div className="flex flex-col space-y-1">
                            <Label>Tipo Cabina</Label>
                            <Select value={editCabin.type_cabin} onValueChange={(value) => setEditCabin((prev: any) => ({ ...prev, type_cabin: value }))}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="singola">Singola</SelectItem>
                                <SelectItem value="doppia">Doppia</SelectItem>
                                <SelectItem value="famigliare">Famigliare</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex flex-col space-y-1">
                            <Label>Posti</Label>
                            <Input type="number" min={1} max={5} value={editCabin.num_places} onChange={(e) => setEditCabin((prev: any)  => ({ ...prev, num_places: Number(e.target.value) }))} />
                          </div>

                          <div className="flex flex-col space-y-1">
                            <Label>Prezzo</Label>
                            <Input type="number" step="0.01" value={editCabin.price} onChange={(e) => setEditCabin((prev: any) => ({ ...prev, price: parseFloat(e.target.value) }))} />
                          </div>
                        </div>

                        <DialogFooter className="mt-4 flex justify-end gap-2">
                          <DialogClose asChild><Button variant="outline">Annulla</Button></DialogClose>
                          <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700">Salva</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  )}
                </Dialog>

                <Button variant="destructive" onClick={() => handleDelete(cabin.id)}>Elimina</Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
