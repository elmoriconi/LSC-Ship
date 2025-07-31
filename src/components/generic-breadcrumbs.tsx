import { Link } from "@tanstack/react-router";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";

type BreadcrumbEntry = {
  label: string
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
                    <BreadcrumbItem key={idx}>
                        {item.href && !item.isCurrent ? (
                        <BreadcrumbLink asChild>
                            <Link to={item.href}>{item.label}</Link>
                        </BreadcrumbLink>
                        ) : (
                            <BreadcrumbPage>{item.label}</BreadcrumbPage>
                        )}
                        {!isLast && <BreadcrumbSeparator />}
                    </BreadcrumbItem>
                )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}