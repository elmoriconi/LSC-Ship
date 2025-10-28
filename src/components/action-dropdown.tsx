import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { Button } from "./ui/button"

type ActionsDropdownProps = Array<{
    id: string
    component: React.ReactElement
}>

export default function ActionsDropdown({ items }: { items: ActionsDropdownProps }) {
    return (
        <DropdownMenu>
            <div className="relative inline-block">
                <DropdownMenuTrigger asChild>
                    <Button 
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 has-[>svg]:px-3 h-8 w-8 p-0" 
                        variant="ghost">
                            ...
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent  align="end" sideOffset={8} className="shadow-md -mr-2 absolute top-full right-0 mt-2 z-2 min-w-44 text-sm shadow-soft-3xl origin-top-right rounded-lg bg-slate-50 px-2 py-4 text-slate-500 transition-transform">
                    <DropdownMenuGroup>
                        {items.map((item) => (
                            <div>
                                <DropdownMenuItem asChild key={item.id}>
                                    {item.component}
                                </DropdownMenuItem>
                            </div>
                        ))}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </div>
        </DropdownMenu>
    )
}