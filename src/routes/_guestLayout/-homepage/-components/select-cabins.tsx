import { withForm } from "@/hooks/form";
import { searchFormParams } from "./search-form";
import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ChevronsDown } from "lucide-react";

const SelectCabinsComponent = ({ form }: { form: any }) => {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          aria-expanded={open}
          className="w-[170px] bg-white cursor-pointer text-[#1b2a41] font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
          <span>
            {!!form.state.values.num_cabins
              ? `${form.state.values.num_cabins} Cabins`
              : "Select cabins"}
          </span>
          <ChevronsDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
        <form.AppField name="num_cabins">
          {(field : any) => <field.PlusMinus label="Cabins" min={0} />}
        </form.AppField>
      </PopoverContent>
    </Popover>
  );
};

export const SelectCabins = withForm({
  ...searchFormParams,
  render: (props) => <SelectCabinsComponent {...props} />,
});
