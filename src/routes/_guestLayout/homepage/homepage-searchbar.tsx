import { SearchItinerary } from "@/components/search-itinerary-combobox";
import { SelectDates } from "@/components/select-dates-range-calendar";
import { Card } from "@/components/ui/card";
import { useAppForm } from "@/hooks/form";
import { searchFormParams, type searchCruiseSchemaType } from "./-components/search-form";
import { CruiseTypeSelection } from "./-components/cruise-type-checkbox";
import { ComfortLevelSelection } from "./-components/comfort-level-checkbox";
import { SelectGuests } from "./-components/select-guests";
import { SelectCabins } from "./-components/select-cabins";
import { useCart } from "@/integrations/cart/cart-provider";


//prima versione
// export function HomepageSearchbar({
//   onSearchCruises,
// }: {
//   onSearchCruises: (value: searchCruiseSchemaType) => void;
// }) {
//   const { selectGuests } = useCart();

//   const form = useAppForm({
//     ...searchFormParams,
//     onSubmit: ({ value }) => {
//       selectGuests(value.adults, value.kids);
//       onSearchCruises(value);
//     },
//   });

//   return (
//     <Card className="bg-gradient-to-tr from-blue-700/80 via-blue-600/70 to-cyan-400/70 rounded-3xl w-full max-w-5xl shadow-2xl backdrop-blur-md border border-white/20 p-6">
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           e.stopPropagation();
//           form.handleSubmit();
//         }}
//         className="flex flex-col gap-6"
//       >
//         {/* Prima riga: Guests + Cabins */}
//         <div className="flex flex-wrap items-center justify-center gap-6">
//           <SelectGuests form={form}/>
//           <SelectCabins form={form}/>
//         </div>

//         {/*  Seconda riga: Filtri extra */}
//         <div className="flex flex-wrap items-center justify-center gap-6 text-[#1b2a41] font-semibold">
//           <SearchItinerary form={form} />
//           <SelectDates form={form} />
//           <CruiseTypeSelection form={form} />
//           <ComfortLevelSelection form={form} />
//         </div>

//         {/*  Search */}
//         <div className="flex justify-end">
//           <form.AppForm>
//             <form.Button className="relative bg-gradient-to-r from-cyan-300 to-sky-400 text-blue-900 font-extrabold tracking-wide px-10 py-4 rounded-full border border-white/50 shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70 before:content-[''] before:absolute before:inset-0 before:bg-white/30 before:opacity-0 hover:before:opacity-100 before:transition-opacity">
//               Search
//             </form.Button>
//           </form.AppForm>
//         </div>
//       </form>
//     </Card>
//   );
// }


export function HomepageSearchbar({
  onSearchCruises,
}: {
  onSearchCruises: (value: searchCruiseSchemaType) => void
}) {
  const { selectGuests } = useCart()

  const form = useAppForm({
    ...searchFormParams,
    onSubmit: ({ value }) => {
      selectGuests(value.adults, value.kids)
      onSearchCruises(value)
    },
  })

  return (
    <Card className="bg-gradient-to-tr from-blue-700/80 via-blue-600/70 to-cyan-400/70  w-full rounded-none shadow-lg backdrop-blur-md border-b border-white/20 p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}className="flex flex-wrap items-center justify-between gap-4">
        <SelectGuests form={form} />
        <SelectCabins form={form} />
        <SearchItinerary form={form} />
        <SelectDates form={form} />
        <CruiseTypeSelection form={form} />
        <ComfortLevelSelection form={form} />
        <form.AppForm>
          <form.Button className="relative bg-gradient-to-r from-cyan-300 to-sky-400 text-blue-900 font-extrabold tracking-wide px-8 py-4 rounded-full border border-white/50 shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70 before:content-[''] before:absolute before:inset-0 before:bg-white/30 before:opacity-0 hover:before:opacity-100 before:transition-opacity">
            Search
          </form.Button>
        </form.AppForm>
      </form>
    </Card>
  )
}
