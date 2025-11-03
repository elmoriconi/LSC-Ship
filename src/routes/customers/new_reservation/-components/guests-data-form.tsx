import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent } from "@/components/ui/popover";
import { useAppForm } from "@/hooks/form";
import { parseStringToDate } from "@/lib/utils";
import { PopoverTrigger } from "@radix-ui/react-popover";
import { ChevronsDown } from "lucide-react";
import React from "react";
import z from "zod";

export const guestsDetailsSchema = z.object({
    name: z.string().min(1, "Field required"),
    surname: z.string().min(1, "Field required"),
    date_of_birth: z.date().nullable(),
    address: z.string().min(1, "Field required")
})

export function GuestsDetailsCard() {
    const [open, setOpen] = React.useState(false)
    const form = useAppForm({
        defaultValues: {
            name: "",
            surname: "",
            date_of_birth: null as Date | null,
            address: ""
        },
        validators: {
            onChange: guestsDetailsSchema
        }
    })
    return (
        <Card>
            <CardContent>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    form.handleSubmit()
                }}>
                    <div className="mt-1 mb-1">
                        <div className="inline-flex items-center w-fit gap-5">
                            <form.AppField name="name">
                                {(field) => <field.TextField placeholder="Name" />} 
                            </form.AppField>
                            <form.AppField name="surname">
                                {(field) => <field.TextField placeholder="Surname" />} 
                            </form.AppField>
                        </div>
                        <div className="flex items-center justify-between mt-4 size-auto">
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" aria-expanded={open} className="w-max cursor-pointer font-light">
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
                                        {(field) => <field.SingleDateSelection disablePreviousDates={false} />}
                                    </form.AppField>
                                </PopoverContent>
                            </Popover>                 
                            <form.AppField name="address">
                                {(field) => <field.TextField placeholder="Address" />} 
                            </form.AppField>
                        </div>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
} 