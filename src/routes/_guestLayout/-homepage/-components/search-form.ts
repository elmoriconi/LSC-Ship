import z from "zod"

const all_types = z.enum(['Per famiglia e bambini', 'Per famiglia', 'Luna di miele tradizionale', 'Luna di miele alternativa']);
const comfort = z.enum(['1', '2', '3', '4', '5']);
export const searchCruiseSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),
    num_cabins: z.number().min(0),
    itinerary_name: z.string().nullable(),
    period: z.object({from: z.date().nullable(), to: z.date().nullable()}),
    cruise_type: z.array(all_types).nullable(),
    gradoConf: z.array(comfort).nullable()
}).refine((data) => {
    return !(data.adults == 0 && data.kids > 0) 
}, { message: "Kids can't travel alone", path: ["adults"] })
.refine((data) => {
    return (data.adults >= data.num_cabins) 
    }, { message: "Too many cabins", path: ["num_cabins"] }) 
.refine((data) => {
    return !(data.adults > 0 && data.num_cabins == 0)
    }, { message: "No cabins selected", path: ["adults"] })

export type searchCruiseSchemaType = z.infer<typeof searchCruiseSchema>

export const searchFormParams = {
    defaultValues: {
        adults: 0,
        kids: 0,
        num_cabins: 0,
        itinerary_name: null,
        period: {
            from: null,
            to: null,
        },
        cruise_type: null,
        gradoConf: null,
    } as searchCruiseSchemaType,
    validators: {
        onChange: searchCruiseSchema
    }
}