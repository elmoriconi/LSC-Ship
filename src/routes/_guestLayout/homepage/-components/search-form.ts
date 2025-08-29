import z from "zod"

const all_types = z.enum(['', 'Per famiglia e bambini', 'Per famiglia', 'Luna di miele tradizionale', 'Luna di miele alternativa']);
const comfort = z.number().min(1).max(5)
export const searchCruiseSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),
    num_cabins: z.number().min(0),
    itinerary_name: z.string(),
    period: z.object({from: z.string(), to: z.string()}),
    cruise_type: z.array(all_types),
    gradoConf: z.array(comfort).nullable()
}).refine((data) => {
    return !(data.adults == 0 && data.kids > 0) 
}, { message: "Kids can't travel alone", path: ["adults"] })
.refine((data) => {
    return !(data.adults < data.num_cabins) 
    }, { message: "Too many cabins", path: ["num_cabins"]})

export type searchCruiseSchemaType = z.infer<typeof searchCruiseSchema>

export const searchFormParams  = {
    defaultValues: {
        adults: 0,
        kids: 0,
        num_cabins: 0,
        itinerary_name: "",
        period: {
            from: "",
            to: ""
        },
        cruise_type: [""],
        gradoConf: null,
    } as searchCruiseSchemaType,
    validators: {
        onChange: searchCruiseSchema
    }
}