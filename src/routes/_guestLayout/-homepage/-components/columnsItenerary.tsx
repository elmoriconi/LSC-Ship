import { Link } from "@tanstack/react-router";
import { type ColumnDef, type RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: "text" | "range" | "select";
  }
}

export type GeneralSummaryItinerary = {
  id: string;
  name_itinerary: string;
  count_cruise: number;
  count_destination: number;
};

export const columnsItinerary: ColumnDef<GeneralSummaryItinerary, any>[] = [
   {
    accessorKey: "name_itinerary",
    header: "Name",
    filterFn: "includesString",
    cell: ({ row }) => {
      const itinerary = row.original;
      const ItineraryId = row.original.id; 
      return (
        <Link
          to="/itineraries/$ItineraryId"
          params={{ ItineraryId }} 
          className=" font-semibold hover:underline"
          title={itinerary.name_itinerary}
        >
          {itinerary.name_itinerary}
        </Link>
      );
    },
  },
  {
    accessorKey: "count_cruise",
    header: "Cruises",
  },
  {
    accessorKey: "count_destination",
    header: "Destinations",
  },
];
