import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useAppForm } from "@/hooks/form";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { useNavigate } from '@tanstack/react-router';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ChevronsDown } from "lucide-react";
import { useState } from "react";
import { parseStringToDate } from "@/lib/utils";

const schema = z.object({
    email: z.string().min(1, "Email is required").email("This field must be a valid email"), 
    password: z.string().min(8, "Password must be at least 8 characters"),
    name_customer: z.string().min(1),
    surname: z.string().min(1),
    date_birth: z.date(),
    address_customer: z.string().min(1)
})

export function RegistrationForm() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false)
    const form = useAppForm({
        defaultValues: {
            email: "",
            password: "",
            name_customer: "",
            surname: "",
            date_birth: new Date(),
            address_customer: ""
        },
        validators: {
            onChange: schema,
        },
        onSubmit: async ({value}) => {
            const response = await fetch('http://localhost/api/v0/auth/sign-up', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    email:value.email, 
                    password:value.password, 
                    type_user:"customer", 
                    name_customer:value.name_customer, 
                    surname:value.surname, 
                    date_birth:value.date_birth.toISOString(), 
                    address_customer:value.address_customer
                }),
                credentials: "include",
            })
            if (response.ok) {
                navigate({
                    to: '/login',
                })
            }
            else {
                const errorMessage = await response.json()
                toast.error(errorMessage.detail)
            }
        },
    })
    return (
        <div className="flex flex-col w-full max-w-full px-3 mx-auto lg:mx-0 md:w-7/12 lg:w-5/12 xl:w-4/12">
            <div className="relative flex flex-col min-w-0 break-words bg-transparent border-0 shadow-none lg:py4 dark:bg-gray-950 rounded-2xl bg-clip-border">
                <div className="p-6 pb-0 mb-0">
                    <h4 className="font-bold text-3xl">Sign up</h4>
                </div>
                <div className="flex-auto p-6">
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.handleSubmit()
                    }}>
                        <Label className="inline-block w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Name</Label>
                        <div className="mb-4 bg-white">
                            <form.AppField name="name_customer">
                                {(field) => <field.TextField placeholder="Name" />}
                            </form.AppField>
                        </div>
                        <Label className="inline-block  w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Surname</Label>
                        <div className="mb-4 bg-white">
                            <form.AppField name="surname">
                                {(field) => <field.TextField placeholder="Surname" />}
                            </form.AppField>
                        </div>
                        <Label className="inline-block w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Address</Label>
                        <div className="mb-4 bg-white">
                            <form.AppField name="address_customer">
                                {(field) => <field.TextField placeholder="Address" />}
                            </form.AppField>
                        </div>
                        <Label className="inline-block w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Date of Birth</Label>
                        <div className="mb-4">    
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" aria-expanded={open} className="justify-between cursor-pointer w-[205px] text-[#1b2a41] font-bold">
                                        <span>    
                                            {!!form.state.values.date_birth 
                                                ? parseStringToDate(form.state.values.date_birth.toDateString())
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
                        <Label className="inline-block w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Email</Label>
                        <div className="mb-4 bg-white">
                            <form.AppField name="email">
                                {(field) => <field.TextField placeholder="Email" />}
                            </form.AppField>
                        </div>
                        <Label className="inline-block  w-full mb-2 ml-1 font-bold text-slate-700 text-xs">Password</Label>
                        <div className="mb-4 bg-white">
                            <form.AppField name="password">
                                {(field) => <field.TextField placeholder="Password" type="password"/>}
                            </form.AppField>
                        </div>
                        <div className="min-h-6 pl-7 mb-0.5 block">
                            <Checkbox id="terms" className="w-5 h-5 ease-soft -ml-7 rounded-1.4 checked:bg-gradient-to-tl checked:from-gray-900 checked:to-slate-800 after:text-xxs after:font-awesome after:duration-250 after:ease-soft-in-out duration-250 relative float-left mt-1 cursor-pointer appearance-none border border-solid border-slate-200 bg-white bg-contain bg-center bg-no-repeat align-top transition-all after:absolute after:flex after:h-full after:w-full after:items-center after:justify-center after:text-white after:opacity-0 after:transition-all after:content-['\f00c'] checked:border-0 checked:border-transparent checked:bg-transparent checked:after:opacity-100"/>
                            <Label className="mb-2 ml-1 font-normal text-left cursor-pointer select-none text-sm text-slate-700" htmlFor="terms">Accept terms and conditions</Label>
                        </div>
                        <div className="text-center">
                            <form.AppForm> 
                                <form.SubscribeButton className="inline-block w-full px-6 py-3 mt-6 mb-2 font-bold text-center text-white uppercase align-middle transition-all bg-transparent border-0 rounded-lg cursor-pointer active:opacity-85 hover:shadow-soft-xs leading-pro text-xs ease-soft-in tracking-tight-soft shadow-soft-md bg-150 bg-x-25 bg-gradient-to-tl from-blue-600 to-blue-400 hover:border-slate-700 hover:bg-slate-700 hover:text-white" label="Sign up" />
                            </form.AppForm>
                        </div>
                    </form>
                </div>
                <div className="border-black/12.5 rounded-b-2xl border-t-0 border-solid p-6 text-center pt-0 px-1 sm:px-6">
                    <p className="mx-auto mb-4 w-full">
                        Already have an account?
                        <Link className="px-1 font-bold text-transparent bg-clip-text bg-gradient-to-tl from-blue-600 to-cyan-400" to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}