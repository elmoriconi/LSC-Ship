import { Link } from "@tanstack/react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb"
import type { JSX } from "react"

type BreadcrumbEntry = {
  label: string | JSX.Element
  href?: string
  isCurrent?: boolean
}

export function GenericBreadcrumb({ items }: { items: BreadcrumbEntry[] }) {
    return (
        <Breadcrumb>
            <BreadcrumbList>
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1
                return (
                    <div className="text-[#344767] flex items-center gap-2" key={`item_${item.label}_${idx}`}>
                    <BreadcrumbItem>
                        {item.href && !item.isCurrent ? (
                        <BreadcrumbLink asChild>
                            <Link to={item.href}>{item.label}</Link>
                        </BreadcrumbLink>
                        ) : (
                            <BreadcrumbPage>{item.label}</BreadcrumbPage>
                        )}
                        
                    </BreadcrumbItem>
                    {!isLast && <BreadcrumbSeparator className="ml-1" />}
                    </div>
                )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}