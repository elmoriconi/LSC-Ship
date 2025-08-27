import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";


type FilterDropdownProps = {
    label: string
    field: string
    options: string[]
    onFilter: (field: string, value: string) => void
}

export default function FilterDropdown({label, field, options, onFilter}: FilterDropdownProps) {
    return <DropdownMenu>
                <div className="relative inline-block">
                    <DropdownMenuTrigger asChild>
                        <Button 
                            className="ring ring-offset-2 ring-offset-transparent ring-transparent shadow py-2 inline-block px-6 font-bold text-center uppercase align-right 
                            transition-all bg-transparent border border-solid rounded-lg shadow-none cursor-pointer select-auto hover:scale-102 leading-pro text-xs ease-soft-in 
                            tracking-tight-soft active:opacity-85 active:shadow-soft-xs border-slate-700 text-slate-700 hover:border-slate-700 hover:bg-transparent 
                            hover:opacity-75 active:border-slate-700 active:bg-slate-700 active:text-white" 
                            variant="outline">
                                Filters
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent  align="end" sideOffset={8} className="shadow-md -mr-2">
                        <DropdownMenuGroup>
                            {options.map((option) => (
                                <DropdownMenuItem key={option} onClick={() => onFilter(field, option)}>
                                {`${label}: ${option}`}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator className="h-px my-2 bg-gradient-to-r from-transparent via-black/40 to-transparent"/>
                    <DropdownMenuItem className="text-red-600" onClick={() => onFilter(field, "")}>Remove Filter</DropdownMenuItem>
                    </DropdownMenuContent>
                </div>
            </DropdownMenu>
}
