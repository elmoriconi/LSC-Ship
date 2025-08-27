import { SearchItinerary } from "@/components/search-itinerary-combobox";
import { SelectDates } from "@/components/select-dates-range-calendar";
import { Card } from "@/components/ui/card";
import { SelectGuests } from "./-components/select-guests";
import { useAppForm } from "@/hooks/form";


export function HomepageSearchbar() {
    const form = useAppForm({
        defaultValues: {
            adults: 0,
            kids: 0,
            itinerary_name: "",
            period: {
                from: "",
                to: ""
            }
        },
        onSubmit: ({value}) => {
            console.log(value)
        }
    })
    return (
        <Card>
            <form onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
            }}>
                <div className="inline-flex items-center justify-between gap-5">
                    <SearchItinerary form={form}/>
                    <SelectDates form={form}/>
                    <SelectGuests form={form}/>
                    <form.AppForm>
                        <form.SubscribeButton className="" label="Search"/>
                    </form.AppForm>
                </div>
            </form>
        </Card>
    )
}