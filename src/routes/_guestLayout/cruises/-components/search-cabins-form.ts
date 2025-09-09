import z from "zod"

export const searchCabinsSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),    
    singola: z.number().min(0),
    doppia: z.number().min(0),
    famigliare: z.number().min(0),
    price_range: z.array(z.number().min(0)).nullable()
}).refine((data) => {
    const total_cabins = data.singola + data.doppia + data.famigliare;
    return !(data.adults < total_cabins)
    }, {message: "Too many cabins", path: ["adults"]}
).refine((data) => {
    return !(data.adults == 0 && data.kids > 0) 
}, { message: "Kids can't travel alone", path: ["adults"] })

export type searchCabinsSchemaType = z.infer<typeof searchCabinsSchema>

export const searchCabinsFormParams = {
    defaultValues: {
        adults: 0,
        kids: 0,
        singola: 0,
        doppia: 0,
        famigliare: 0,
        price_range: null
    } as searchCabinsSchemaType,
    validators: {
        onChange: searchCabinsSchema
    }
}