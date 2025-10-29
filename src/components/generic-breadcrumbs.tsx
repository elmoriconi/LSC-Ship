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
                        <div className="text-[#1b2a41] text-sm flex items-center" key={`item_${item.label}_${idx}`}>
                            <BreadcrumbItem>
                                {item.href && !item.isCurrent ? (
                                    <div className={` ${ !(item.href.includes("/admin")) ? !(idx === 0) ? "-mb-10 flex items-center" : "mt-0" : "mt-0"} `}>
                                        <BreadcrumbLink asChild>
                                            <Link to={item.href}>{item.label}</Link>
                                        </BreadcrumbLink>
                                    </div>
                                ) : (
                                    <BreadcrumbPage className={`${ !(item.href?.includes("/admin")) ? !(idx === 0) ? "font-bold -mb-10" : "font-bold mt-0" : "font-bold mt-0"} `}>{item.label}</BreadcrumbPage>
                                )}
                            </BreadcrumbItem>
                            {!isLast && (!(idx === 0) || item.label === "Homepage") ? <BreadcrumbSeparator className={`${ !(item.href?.includes("/admin")) ? "font-bold -mb-10 ml-2" : "font-bold mt-0 ml-2"} `} /> : null}
                        </div>
                    )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}