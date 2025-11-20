import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { useAppForm } from "@/hooks/form"
import { queryClient } from "@/integrations/tanstack-query/root-provider"
import { formatDateString, parseStringToDate } from "@/lib/utils"
import { updateCustomerMutationOptions } from "@/service/customer-service"
import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { ChevronsDown, PenLine } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import z from "zod"

type CustomerDetails = {
    name_customer: string,
    surname: string,
    date_birth: Date,
    address_customer: string,
    email: string,
    created_at: string,
    updated_at: string,
    reservations: number
}

type CustomerDetailsProps = {
    customer: CustomerDetails
}

const updateCustomerSchema = z.object({
    name_customer: z.string().min(1, "Field Required"),
    surname: z.string().min(1, "Field Required"),
    date_birth: z.date(),
    address_customer: z.string().min(1, "Field Required")
})

export type updateCustomerSchemaType = z.infer<typeof updateCustomerSchema>

export function CustomerDetails({customer}: CustomerDetailsProps) {
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const [update, setUpdate] = useState(false)
    const mutation = useMutation(updateCustomerMutationOptions())
    const form = useAppForm({
        defaultValues: {
            name_customer: customer.name_customer,
            surname: customer.surname,
            date_birth: new Date(customer.date_birth),
            address_customer: customer.address_customer
        } as updateCustomerSchemaType,
        validators: {
            onChange: updateCustomerSchema
        },
        onSubmit: async ({value}) => {
            mutation.mutate(
                value,
                {onSuccess: () => {setUpdate(false); 
                    queryClient.invalidateQueries({ queryKey: ['customer-details'] });
                    navigate({ to: "/customers/customer_page" })
                },
                onError: (err: any) => toast.error(err?.message ?? "Error updating")}
            )
        }
    })
    return (
        <div className="space-y-10">
            <Card>
                <CardContent className="py-5 px-11 w-fit inline-flex items-center">
                    <div className="inline-flex items-center gap-10">
                        <img className="w-30 h-30 rounded-full border" src="https://img.daisyui.com/images/profile/demo/2@94.webp"/>
                        <div className="font-bold text-[#1b2a41] space-y-2">
                            <div className="inline-flex items-center gap-5">
                                <h1 className="text-3xl">{customer.name_customer} {customer.surname}</h1>
                                <button type="button" onClick={() => setUpdate(!update)} className="cursor-pointer">
                                    <PenLine size={25} />
                                </button>
                            </div>
                            <p className="text-md text-slate-500">e-mail: <span className="text-[#1b2a41]">{customer.email}</span></p>
                        </div>
                    </div>
                    <Separator orientation="vertical" className='bg-slate-200 w-0.5 h-25 mx-15'/>
                    <div className="font-bold text-slate-500 space-y-5">
                        <p>Creation Date: <span className="text-[#1b2a41]">{formatDateString(customer.created_at, "short", "medium")}</span></p>
                        <p>Last Updated: <span className="text-[#1b2a41]">{formatDateString(customer.updated_at, "short", "medium")}</span></p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    form.handleSubmit()
                }}>
                    <CardHeader className="font-bold text-[#1b2a41] text-2xl mb-5 inline-flex items-center justify-between w-full px-7">
                        <h1>Personal Information</h1>
                        <button type="button" onClick={() => setUpdate(!update)} className="cursor-pointer">
                            <PenLine size={25} />
                        </button>
                    </CardHeader>
                    {!update 
                        ? <CardContent className="font-bold text-slate-500 space-y-5 px-10">
                            <p>Date of Birth: <span className="text-[#1b2a41]">{parseStringToDate(customer.date_birth.toString())}</span></p>
                            <p>Address: <span className="text-[#1b2a41]">{customer.address_customer}</span></p>
                            <p>You have made <span className="text-[#1b2a41] underline text-lg">{customer.reservations}</span> reservations with us so far.</p>
                        </CardContent>
                        : <CardContent className="font-bold text-[#1b2a41] space-y-5 px-10">
                            <div className="w-[50%] text-lg">
                                <form.AppField name="name_customer">
                                    {(field) => <field.TextField label="Name" />}
                                </form.AppField>
                            </div>
                            <div className="w-[50%] text-lg">
                                <form.AppField name="surname">
                                    {(field) => <field.TextField label="Surname" />}
                                </form.AppField>
                            </div>
                            <Label className="font-bold text-[#1b2a41] text-xl">Date of Birth</Label>
                            <div className="text-lg mt-2">   
                                <Popover open={open} onOpenChange={setOpen}>
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" aria-expanded={open} className="justify-between w-[205px] text-[#1b2a41] font-bold">
                                            <span>    
                                                {!!form.state.values.date_birth 
                                                    ? parseStringToDate(customer.date_birth.toString())
                                                    : "Select date" 
                                                }
                                            </span>
                                            <ChevronsDown className="opacity-70" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-full p-0">
                                        <form.AppField name="date_birth">
                                            {(field) => <field.SingleDateSelection disablePreviousDates={false} />}
                                        </form.AppField>
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <div className="w-[50%] text-lg">
                                <form.AppField name="address_customer">
                                    {(field) => <field.TextField label="Address"></field.TextField>}
                                </form.AppField>
                            </div>
                            <form.AppForm>
                                <form.Button type="submit" className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-[#1b2a41] cursor-pointer font-bold shadow-xl hover:text-white">Update</form.Button>
                            </form.AppForm>
                        </CardContent>
                    }
                </form>
            </Card>
        </div>
    )
}