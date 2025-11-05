import {Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem} from "@/components/ui/sidebar"
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible"
import { useAuth } from "@/integrations/auth/auth-provider"
import { Link } from "@tanstack/react-router"
import type { SidebarItem } from "@/routes/customers/-navigation-links-customer"
import type { LucideIcon } from "lucide-react"

type AppSidebarProps = {
  items: SidebarItem[],
  basePath: string
}

function WrapItem({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-5 px-2 py-1 text-sm whitespace-nowrap">
      <div className="w-8 h-8 flex items-center justify-center rounded-md bg-blue-500 text-white">
        <Icon className="w-4 h-4" />
      </div>
      <span className="font-semibold text-base text-inherit">{title}</span>
    </div>
  );
}

function ItemSidebar({ item, basePath }: { item: SidebarItem, basePath: string }) {
  const { user } = useAuth();
  const itemClasses = `flex items-center rounded-lg transition-all duration-300 
    hover:bg-gradient-to-r hover:from-white-500 hover:via-white-300 hover:to-blue-500 
    hover:text-white transform hover:scale-105 px-2 py-5`

  return (
    (!item.visibility || item.visibility.includes(user?.type_user!) || user?.type_user === 'admin') ? (
      item.children && item.children.length > 0 ? (
        <Collapsible key={item.title} className="group/collapsible">
          <SidebarMenuItem className="cursor-pointer">
            <CollapsibleTrigger asChild>
              <div className="py-2">
                <SidebarMenuButton className={itemClasses}>
                  <WrapItem icon={item.icon} title={item.title} />
                </SidebarMenuButton>
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {item.children.map((subItem: any) =>
                  (!subItem.visibility || subItem.visibility.includes(user?.type_user) || user?.type_user === 'admin') ? (
                    <SidebarMenuSubItem
                      key={subItem.title}
                      className="rounded-md px-2 py-1 hover:bg-blue-100 transition-colors duration-300"
                    >
                      <Link
                        activeOptions={{ exact: true }}
                        activeProps={{ className: "link-active" }}
                        to={subItem.url}
                      >
                        <WrapItem icon={item.icon} title={item.title} />
                      </Link>
                      {/* <Link
                        activeOptions={{ exact: true }}
                        activeProps={{ className: "link-active" }}
                        to={subItem.url}
                      >
                        {subItem.title}
                      </Link> */}
                    </SidebarMenuSubItem>
                  ) : null
                )}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      ) : (
        <SidebarMenuItem key={item.title}>
          <div className="py-2">
            <SidebarMenuButton asChild className={itemClasses}>
              <Link
                activeOptions={{ exact: item.url === basePath }}
                activeProps={{ className: "link-active" }}
                to={item.url}
              >
                <WrapItem icon={item.icon} title={item.title} />
              </Link>
            </SidebarMenuButton>
          </div>
        </SidebarMenuItem>
      )
    ) : null
  );
}

export function AppSidebar({items, basePath}: AppSidebarProps) {
  return (
    <Sidebar className="border-none">
      <SidebarContent className="bg-slate-50 shadow-lg">
        <SidebarGroup>
            <SidebarGroupLabel className="flex items-center justify-center px-2 py-10 mb-5">
              <Link to="/"> 
                <img src="/logoProvvisorio.png" alt="Logo" className="mt-25 w-60 h-55" />
              </Link>
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-20">
              <SidebarMenu className="gap-3">
                {items.map(item => (<ItemSidebar basePath={basePath} key={item.title} item={item} />))}
              </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent> 
    </Sidebar>
  )
}