import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAppForm } from "@/hooks/form";
import { parseStringToDate } from "@/lib/utils";
import { ChevronsDown, CreditCard } from "lucide-react";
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
        <div>
            <div className="grid-cols-2">
                 <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    form.handleSubmit()
                }}>
                    <div className="mt-1 mb-1">
                        <h2 className="font-bold text-[#344767] text-2xl mb-3">Cardholder data</h2>
                        <div className="w-full text-[#344767] font-bold">
                            <form.AppField name="name">
                                {(field) => <field.TextField placeholder="Full Name" />} 
                            </form.AppField>
                        </div>
                    </div>
                    <div className="flex items-center mt-5 gap-3 size-auto text-[#344767] font-bold justify-between">
                        <Popover open={openBirthDate} onOpenChange={setOpenBirthDate}>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-[150px] justify-between text-[#344767] font-bold">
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
                        <form.AppField name="email">
                            {(field) => <field.TextField placeholder="Email" />}
                        </form.AppField>
                    </div>
                    <div className="w-full text-[#344767] font-bold mt-5">
                        <form.AppField name="address">
                            {(field) => <field.TextField placeholder="Address" />} 
                        </form.AppField>
                    </div>
                    <h2 className="font-bold text-[#344767] text-[#344767] font-bold text-2xl mb-3 mt-6">Card data</h2>
                    <div className="w-full flex items-center gap-3 text-[#344767] font-bold">
                        <form.AppField name="card_number">
                            {(field) => <field.TextField placeholder="Card Number" className="flex-1" />} 
                        </form.AppField>
                        <CreditCard className="size-9" />
                    </div>
                    <div className="flex items-center mt-5 gap-3 size-auto text-[#344767] font-bold justify-between">
                        <form.AppField name="pin">
                            {(field) => <field.TextField placeholder="CVC" />} 
                        </form.AppField>
                        <Popover open={openExpirationDate} onOpenChange={setOpenExpirationDate}>
                            <PopoverTrigger asChild>
                                <Button variant="outline" className="w-[150px] text-[#344767] font-bold justify-between">
                                    <span>    
                                        {!!form.state.values.expiration_date
                                        ? `${parseStringToDate(form.state.values.expiration_date.toDateString())}` 
                                        : "Expiry"}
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
            </div>
        </div>
    )
}