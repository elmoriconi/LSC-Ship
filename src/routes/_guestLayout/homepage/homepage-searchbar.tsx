import { SearchItinerary } from "@/components/search-itinerary-combobox";
import { SelectDates } from "@/components/select-dates-range-calendar";
import { Card, CardTitle } from "@/components/ui/card";
import { SelectGuests } from "./-components/select-guests";
import { useAppForm } from "@/hooks/form";
import { searchFormParams } from "./-components/search-form";
import { CruiseTypeSelection } from "./-components/cruise-type-checkbox";


export function HomepageSearchbar() {
    const form = useAppForm({
        ...searchFormParams,
        onSubmit: ({value}) => {
            console.log(value)
        }
    })
    return (
        <Card className="bg-gradient-to-tl from-blue-600/[40.00%] to-cyan-400/[40.00%] rounded-3xl w-[50%]">
            <CardTitle className="font-bold text-[#344767] text-2xl inline-flex justify-center">
                Find your next cruise <img src="/cruise-icon.svg" />
            </CardTitle>
            <form onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
            }}>
                <div className="flex w-fit items-center mx-auto justify-between px-5 gap-4">
                    <SearchItinerary form={form}/>
                    <SelectDates form={form}/>
                    <SelectGuests form={form}/>
                    <form.AppForm>
                        <form.SubscribeButton className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black shadow-xl" label="Search"/>
                    </form.AppForm>
                </div>
                <div className="flex w-fit items-center mx-auto justify-between px-5 gap-4 text-[#344767] font-bold mt-4">
                    <p>
                        Other filters:
                    </p>
                    <CruiseTypeSelection form={form} />
                    <p>
                        Price range selection
                    </p>
                    <p>
                        Grado comf selection
                    </p>
                </div>
            </form>
        </Card>
    )
}
