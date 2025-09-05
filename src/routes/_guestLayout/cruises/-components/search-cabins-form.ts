import z from "zod"

export const searchCabinsSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),    
    singola: z.number().min(0),
    doppia: z.number().min(0),
    famigliare: z.number().min(0),
    min_price: z.number().nullable(),
    max_price: z.number().nullable()
}).refine((data) => {
    const total_cabins = data.singola + data.doppia + data.famigliare;
    return data.adults > total_cabins
    }, { message: "Too many cabins", path: ["adults"]}
)

export type searchCabinsSchemaType = z.infer<typeof searchCabinsSchema>

export const searchCabinsFormParams = {
    defaultValues: {
        adults: 0,
        kids: 0,
        singola: 0,
        doppia: 0,
        famigliare: 0,
        min_price: null,
        max_price: null
    } as searchCabinsSchemaType,
    validators: {
        onChange: 
            searchCabinsSchema
    }
}