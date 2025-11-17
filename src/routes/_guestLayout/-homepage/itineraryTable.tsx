import { summaryItineraryMutationOptions, summaryQueryItineraries } from "@/service/itinerary-service";
import { useSortedTable } from "@/components/useSortedTable";
import { columnsItinerary } from "./-components/columnsItenerary";
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ItineraryDataTable } from "./-components/ItineraryDataTable";

export function ItineraryTable() {
  const { data: initialData = [], isLoading, error } = useQuery(summaryQueryItineraries());
  const filterMutation = useMutation(summaryItineraryMutationOptions());

  const [activeFilters, setActiveFilters] = useState({ column_search: "name_itinerary", text: "" });

  //  debounce del testo
  const [debouncedText, setDebouncedText] = useState("");
  
  const filterTable = (params: { column_search?: string; text?: string }) => {
    const newFilters = { ...activeFilters, ...params };
    setActiveFilters(newFilters);
    localStorage.setItem("itinerarySummaryFilters", JSON.stringify(newFilters));
  };

  //  aspetta 500ms dopo l’ultimo input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedText(activeFilters.text);
    }, 300); // ritardo

    return () => clearTimeout(handler); // cancella timeout se continua a digitare
  }, [activeFilters.text]);

  //  chiama il backend solo quando debouncedText cambia
  useEffect(() => {
    filterMutation.mutate({ text: debouncedText });
  }, [debouncedText]);

  useEffect(() => {
    filterMutation.mutate({ text: activeFilters.text });
  }, []);

  const { tableData, updatedColumns } = useSortedTable(
    columnsItinerary,
    filterTable,
    [],
    initialData
  );

  let currentData = tableData;
  if (activeFilters.text?.length > 0) {
    currentData = filterMutation.data?.length ? filterMutation.data : [];
  } else if (filterMutation.data?.length) {
    currentData = filterMutation.data;
  }

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;

  return (
    <div className="container mx-auto py-10">
      <ItineraryDataTable
        columns={updatedColumns}
        data={currentData}
        column_filter="name_itinerary"
        message_filter="Filter by itinerary name..."
        onSearch={(col, txt) => filterTable({ column_search: col, text: txt })}
        searchValue={activeFilters.text || ""}
        pageSize={5}
        showColumnDropdown = {false}
      />
    </div>
  );
}
