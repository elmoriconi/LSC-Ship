import { Link } from "@tanstack/react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb"
import type { JSX } from "react"

type BreadcrumbEntry = {
  label: string | JSX.Element
  href?: string
  isCurrent?: boolean
}
//modifiche per sonar manca fare commit , merge da test e poi da test push
export function GenericBreadcrumb({ items }: { items: BreadcrumbEntry[] }) {
  const getClassName = (href?: string, idx?: number, isPage?: boolean) => {
    const base = href?.includes("/admin") ? "mt-0" : idx === 0 ? "mt-0" : "-mb-10"
    return isPage ? `font-bold ${base}` : `${base} flex items-center`
  }

  const getSeparatorClass = (href?: string) =>
    href?.includes("/admin") ? "font-bold mt-0 ml-2" : "font-bold -mb-10 ml-2"

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1

          return (
            <div
              className="text-[#1b2a41] text-sm flex items-center"
              key={`item_${item.label}_${idx}`}
            >
              <BreadcrumbItem>
                {item.href && !item.isCurrent ? (
                  <div className={getClassName(item.href, idx)}>
                    <BreadcrumbLink asChild>
                      <Link to={item.href}>{item.label}</Link>
                    </BreadcrumbLink>
                  </div>
                ) : (
                  <BreadcrumbPage className={getClassName(item.href, idx, true)}>
                    {item.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>

              {!isLast && (!(idx === 0) || item.label === "Homepage") && (
                <BreadcrumbSeparator className={getSeparatorClass(item.href)} />
              )}
            </div>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
