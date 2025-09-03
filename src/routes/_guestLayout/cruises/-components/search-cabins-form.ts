import z from "zod"

const all_types = z.enum(['singola', 'doppia', 'famigliare']);
export const searchCabinsSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),    num_cabins: z.number().nullable(),
    cabin_type: z.array(all_types).nullable(),
    max_price: z.number().nullable()
}).refine((data) => {
    return data.num_cabins !== null && !(data.adults < data.num_cabins) 
    }, { message: "Too many cabins", path: ["num_cabins"]}
)

export type searchCabinsSchemaType = z.infer<typeof searchCabinsSchema>

export const searchCabinsFormParams = {
    defaultValues: {
        adults: 0,
        kids: 0,
        num_cabins: null,
        cabin_type: null,
        max_price: null
    } as searchCabinsSchemaType,
    validators: {
        onChange: searchCabinsSchema
    }
}