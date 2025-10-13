import { cn } from "@/lib/utils"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./ui/pagination"
import type { Table } from "@tanstack/react-table"

export function getPagination(currentPage: number, totalPages: number) {
  const pages: (number | string)[] = []

  if (totalPages <= 1) {
    pages.push(1)
    return pages
  }

  pages.push(1)

  if (currentPage > 2) {
    pages.push("...")
  }

  if (currentPage !== 1 && currentPage !== totalPages) {
    pages.push(currentPage)
  }

  if (currentPage < totalPages - 1) {
    pages.push("...")
  }
  pages.push(totalPages)

  return pages
}

export function TablePagination<TData>({
  table,
  currentPage,
  totalPages,
  onPageChange,
}: {
  table: Table<TData>
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
    const pageItems = getPagination(currentPage, totalPages)
    return (
        <div className="dataTable-pagination">
            <Pagination>
                <PaginationContent className="dataTable-pagination-list">
                    <PaginationItem>
                        <PaginationPrevious 
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                if (table.getCanPreviousPage()) {
                                    table.previousPage()
                                }
                                }}
                            className={cn(
                                table.getCanPreviousPage()
                                    ? "pointer-events-auto opacity-100"
                                    : "pointer-events-none opacity-50"
                            )}
                        />
                    </PaginationItem>
                    {pageItems.map((item, index) => (
                        <PaginationItem key={index} >
                            {typeof item === "number" ? (
                                <PaginationLink className={currentPage === item ? "active-pagination" : ""}
                                    href="#"
                                    isActive={currentPage === item}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onPageChange(item);
                                    }}
                                >
                                    {item}
                                </PaginationLink>
                            ) : (
                                <span className="px-2 text-muted-foreground select-none">...</span>
                            )}
                        </PaginationItem>
                    ))}
                    <PaginationItem>
                         <PaginationNext
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                if (table.getCanNextPage()) {
                                    table.nextPage();
                                }
                            }}
                            className={cn(
                                table.getCanNextPage()
                                    ? "pointer-events-auto opacity-100"
                                    : "pointer-events-none opacity-50"
                            )}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    );
}