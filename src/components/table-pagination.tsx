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

export function TablePagination<TData>({table, currentPage, totalPages, onPageChange
}: {table: Table<TData>, currentPage: number, totalPages: number, onPageChange: (page: number) => void}) {
  const pageItems = getPagination(currentPage, totalPages)
  return (
    <div className="dataTable-pagination flex justify-center mt-4">
      <Pagination>
        <PaginationContent className="inline-flex items-center space-x-1">
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (table.getCanPreviousPage()) table.previousPage();
              }}
              className={cn(
                "px-3 py-1 rounded-lg border transition-all duration-200 hover:bg-blue-100 dark:hover:bg-gray-800 hover:shadow-md",
                table.getCanPreviousPage()
                  ? "pointer-events-auto opacity-100 text-blue-600 dark:text-blue-400"
                  : "pointer-events-none opacity-50 text-gray-400"
              )}
            />
          </PaginationItem>
          {pageItems.map((item, index) => (
            <PaginationItem key={index}>
              {typeof item === "number" ? (
                <PaginationLink
                  href="#"
                  isActive={currentPage === item}
                  onClick={(e) => {
                    e.preventDefault();
                    onPageChange(item);
                  }}
                  className={cn(
                    "rounded-full px-4 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300",
                    currentPage === item ? "opacity-100" : "opacity-70"
                  )}
                >
                  {item}
                </PaginationLink>
              ) : (
                <span className="px-2 text-gray-400 select-none dark:text-gray-500">...</span>
              )}
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (table.getCanNextPage()) table.nextPage();
              }}
              className={cn(
                "px-3 py-1 rounded-lg border transition-all duration-200 hover:bg-blue-100 dark:hover:bg-gray-800 hover:shadow-md",
                table.getCanNextPage()
                  ? "pointer-events-auto opacity-100 text-blue-600 dark:text-blue-400"
                  : "pointer-events-none opacity-50 text-gray-400"
              )}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}