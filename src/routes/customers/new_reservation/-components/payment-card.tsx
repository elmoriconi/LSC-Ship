import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAppForm } from "@/hooks/form";
import { parseStringToDate } from "@/lib/utils";
import { ChevronsDown } from "lucide-react";
import React from "react";
import z from "zod";

export const paymentSchema = z.object({
    name: z.string().min(1, "Field required"),
    date_of_birth: z.date().nullable(),
    address: z.string().min(1, "Field required"),
    email: z.string().min(1, "Email is required").email("This field must be a valid email"),
    card_number: z.string().min(15).max(16),
    pin: z.string().min(3),
    expiration_date: z.date().nullable()
})

export function PaymentCard() {
    const form = useAppForm({
        defaultValues: {
            name: "",
            date_of_birth: null as Date | null,
            address: "",
            email: "",
            card_number: "",
            pin: "",
            expiration_date: null as Date | null
        },
        validators: {
            onChange: paymentSchema 
        }
    })
    const [openBirthDate, setOpenBirthDate] = React.useState(false)
    const [openExpirationDate, setOpenExpirationDate] = React.useState(false)
    return (
        <Card>
            <CardContent className="grid-cols-2">
                 <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    form.handleSubmit()
                }}>
                    <div className="mt-1 mb-1">
                        <h2 className="font-bold text-[#344767] text-2xl mb-2">Cardholder's personal data</h2>
                        <div className="w-full">
                            <form.AppField name="name">
                                {(field) => <field.TextField placeholder="Full Name" />} 
                            </form.AppField>
                        </div>
                    </div>
                    <div className="mt-5">
                        <Popover open={openBirthDate} onOpenChange={setOpenBirthDate}>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-max font-light">
                                    <span>    
                                        {!!form.state.values.date_of_birth
                                        ? `${parseStringToDate(form.state.values.date_of_birth.toDateString())}` 
                                        : "Date of birth"}
                                    </span>
                                    <ChevronsDown className="opacity-70" />
                                </Button>
                            </PopoverTrigger> 
                            <PopoverContent className="w-full p-0">
                                <form.AppField name="date_of_birth">
                                    {(field) => <field.SingleDateSelection />}
                                </form.AppField>
                            </PopoverContent>
                        </Popover>     
                    </div>
                    <div className="flex items-center mt-5 gap-3 size-auto">
                        <form.AppField name="address">
                            {(field) => <field.TextField placeholder="Address" />} 
                        </form.AppField>
                        <form.AppField name="email">
                            {(field) => <field.TextField placeholder="Email" />}
                        </form.AppField>
                    </div>
                    <h2 className="font-bold text-[#344767] text-2xl mb-2 mt-3">Card's data</h2>
                    <div className="w-full">
                        <form.AppField name="card_number">
                            {(field) => <field.TextField placeholder="Card Number" />} 
                        </form.AppField>
                    </div>
                    <div className="flex items-center mt-5 gap-3 size-auto">
                        <form.AppField name="pin">
                            {(field) => <field.TextField placeholder="Pin" />} 
                        </form.AppField>
                        <Popover open={openExpirationDate} onOpenChange={setOpenExpirationDate}>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-max font-light">
                                    <span>    
                                        {!!form.state.values.expiration_date
                                        ? `${parseStringToDate(form.state.values.expiration_date.toDateString())}` 
                                        : "Expiration date"}
                                    </span>
                                    <ChevronsDown className="opacity-70" />
                                </Button>
                            </PopoverTrigger> 
                            <PopoverContent className="w-full p-0">
                                <form.AppField name="expiration_date">
                                    {(field) => <field.SingleDateSelection />}
                                </form.AppField>
                            </PopoverContent>
                        </Popover>    
                    </div> 
                </form>
                {/* recap e bottone per pagamento a destra della card */}
            </CardContent>
        </Card>
    )
}