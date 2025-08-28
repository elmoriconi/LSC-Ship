import z from "zod"

const all_types = z.enum(['Per famiglia e bambini', 'Per famiglia', 'Luna di miele tradizionale', 'Luna di miele alternativa']);

const searchCruiseSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),
    itinerary_name: z.string(),
    period: z.object({from: z.string(), to: z.string()}),
    cruise_type: z.array(all_types)
}).refine((data) => {
    return !(data.adults == 0 && data.kids > 0) 
}, { message: "Kids can't travel alone", path: ["adults"] })

export const searchFormParams  = {
    defaultValues: {
        adults: 0,
        kids: 0,
        itinerary_name: "",
        period: {
            from: "",
            to: ""
        },
        cruise_type: [""],

    },
    validators: {
        onChange: searchCruiseSchema
    }
}