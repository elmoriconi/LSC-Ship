import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { createCabinMutationOptions, updateCabinMutationOptions, deleteCabinMutationOptions, shipListCabins } from '@/service/cabin-admin'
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

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {(error as Error).message}</div>

  const listCabins = data?.cabins ?? []

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    let parsedValue
    switch (name) {
      case "num_places":
        parsedValue = Number.parseInt(value);
        break;
      case "price":
        parsedValue = Number.parseFloat(value);
        break;
      default:
        parsedValue = value;
    }
    setFormData(prev => ({
      ...prev,
      [name]: parsedValue
    }))
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.num.trim()) return
    createMutation.mutate({ data: formData }, {
      onSuccess: () => {
        queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
        toast.success("Cabin created successfully!")
        setFormData({ num: '', ship_id: updateShipId, type_cabin: 'singola', num_places: 1, price: 0 })
      },
      onError: (err: any) => {
        toast.error(err?.message ?? "Error creating cabin")
      } 
    })
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!editCabin) return
    
      updateMutation.mutate({
        cabin_id: editCabin.id,
        data: editCabin,
      },{
        onSuccess: () => {
            queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
            toast.success("Cabin updated successfully!")
            setEditCabin(null)
        },
          onError: (err: any) => {
    toast.error(err?.message ?? "Error updating")
  }
      })
  }

  async function handleDelete(cabin_id: string) {
    if (confirm("Are you sure you want to delete this cabin?")) {

        deleteMutation.mutate({ cabin_id }, {
            onSuccess: () => {
              queryClient.refetchQueries({ queryKey: ['ship-list-cabin', updateShipId] })
              toast.success("Cabin deleted successfully!")
            },
            onError: (err: any) => {
    toast.error(err?.message ?? "Error deleting")
  }
        })
      
    }
  }

  return (
    <Card className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border-0 shadow-none">
      <CardHeader className="p-6 border-0 shadow-none relative">
        <CardTitle className="text-center text-2xl font-bold text-blue-600 dark:text-white relative inline-block
          after:block after:w-100 after:h-[2px] after:bg-gray-200 after:mt-6 after:mx-auto">
          Manage Cabins
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6 border-0 shadow-none">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-blue-600 dark:text-blue-300">List Cabins</h3>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 cursor-pointer text-white hover:bg-blue-700 rounded-lg shadow-sm transition">
                Add Cabin
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] rounded-xl p-4">
              <form onSubmit={handleCreate} className="space-y-4">
                <DialogHeader>
                  <DialogTitle>New Cabin</DialogTitle>
                  <DialogDescription>The following fields are required, make sure to fill them all.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 mt-2">
                  <div className="flex flex-col space-y-1">
                    <Label htmlFor='num'>Number <span className="text-sm text-gray-500">max 5 char</span></Label>
                    <Input id="num" name="num" value={formData.num} onChange={handleChange} className="rounded-lg border-gray-300 dark:border-gray-600 p-2" />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <Label>Type</Label>
                    <Select value={formData.type_cabin} onValueChange={(value) => setFormData(prev => ({ ...prev, type_cabin: value as any }))}>
                      <SelectTrigger className="rounded-lg border-gray-300 dark:border-gray-600 p-2 cursor-pointer"><SelectValue /></SelectTrigger>
                      <SelectContent className="rounded-lg shadow-lg">
                        <SelectItem value="singola">Singola</SelectItem>
                        <SelectItem value="doppia">Doppia</SelectItem>
                        <SelectItem value="famigliare">Famigliare</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <Label>Places</Label>
                    <Input name="num_places" type="number" min={1} max={5} value={formData.num_places} onChange={handleChange} className="rounded-lg border-gray-300 dark:border-gray-600 p-2"/>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <Label>Price</Label>
                    <Input name="price" type="number" step="0.01" min={0} value={formData.price} onChange={handleChange} className="rounded-lg border-gray-300 dark:border-gray-600 p-2"/>
                  </div>
                </div>
                <DialogFooter className="mt-4 flex justify-end gap-2">
                  <DialogClose asChild><Button variant="outline" className='cursor-pointer'>Cancel</Button></DialogClose>
                  <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-sm transition cursor-pointer">Create</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        {/* Lista Cabine */}
        <ul className="space-y-2">
          {listCabins.map((cabin: any, index: number) => (
            <li key={cabin.id} className={`flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700' : 'bg-white dark:bg-gray-800'} shadow-sm hover:shadow-md transition`}>
              <div className="flex-1 space-x-4 text-gray-700 dark:text-gray-200">
                <span className="font-semibold">#{cabin.num}</span>
                <span>{cabin.type_cabin}</span>
                <span>{cabin.num_places} places</span>
                <span>€{cabin.price.toFixed(2)}</span>
                <span className="text-sm text-gray-500">({cabin.is_enabled ? "✅ Active" : "❌ Inactive"})</span>
              </div>
              <div className="flex gap-2">
                <Dialog open={editCabin?.id === cabin.id} onOpenChange={(open) => !open && setEditCabin(null)}>
                  <DialogTrigger asChild>
                    <Button variant="outline" onClick={() => setEditCabin(cabin)} className="rounded-lg cursor-pointer">Update</Button>
                  </DialogTrigger>
                  {editCabin?.id === cabin.id && (
                    <DialogContent className="sm:max-w-[500px] rounded-xl p-4">
                      <form onSubmit={handleUpdate} className="space-y-4">
                        <DialogHeader>
                          <DialogTitle>Update Cabin</DialogTitle>
                        </DialogHeader>

                        <div className="grid gap-4 mt-2">
                          <div className="flex flex-col space-y-1">
                            <Label>Number</Label>
                            <Input value={editCabin.num} onChange={(e) => setEditCabin((prev: any) => ({ ...prev, num: e.target.value }))} className="rounded-lg border-gray-300 dark:border-gray-600 p-2"/>
                          </div>

                          <div className="flex flex-col space-y-1">
                            <Label>Type</Label>
                            <Select value={editCabin.type_cabin} onValueChange={(value) => setEditCabin((prev: any) => ({ ...prev, type_cabin: value }))}>
                              <SelectTrigger className="rounded-lg border-gray-300 dark:border-gray-600 p-2 cursor-pointer"><SelectValue /></SelectTrigger>
                              <SelectContent className="rounded-lg shadow-lg">
                                <SelectItem value="singola">Singola</SelectItem>
                                <SelectItem value="doppia">Doppia</SelectItem>
                                <SelectItem value="famigliare">Famigliare</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <Label>Places</Label>
                            <Input type="number" min={1} max={5} value={editCabin.num_places} onChange={(e) => setEditCabin((prev: any) => ({ ...prev, num_places: Number(e.target.value) }))} className="rounded-lg border-gray-300 dark:border-gray-600 p-2"/>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <Label>Price</Label>
                            <Input type="number" step="0.01" value={editCabin.price} onChange={(e) => setEditCabin((prev: any) => ({ ...prev, price: Number.parseFloat(e.target.value) }))} className="rounded-lg border-gray-300 dark:border-gray-600 p-2"/>
                          </div>
                        </div>
                        <DialogFooter className="mt-4 flex justify-end gap-2">
                          <DialogClose asChild><Button variant="outline" className='cursor-pointer'>Cancel</Button></DialogClose>
                          <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-sm transition cursor-pointer">Save</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  )}
                </Dialog>
                <Button variant="destructive" onClick={() => handleDelete(cabin.id)} className="rounded-lg cursor-pointer shadow-sm hover:shadow-md transition">Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}