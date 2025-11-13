import { beforeEach, describe, it, vi, expect } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { FormCabin } from "../../../routes/admin/ships/-components/FormCabin"
import { toast } from "sonner"
import { Children } from "react"

// -------------------- MOCKS -------------------- //

// Mock toast di Sonner
vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

// Flag globale per simulare successo o errore delle mutation
let shouldFail = false

// Fake cabins iniziali
const fakeCabins = [
  { id: "1", num: "101", type_cabin: "singola", num_places: 1, price: 100, is_enabled: true },
  { id: "2", num: "102", type_cabin: "doppia", num_places: 2, price: 200, is_enabled: false },
]


// ---- MOCK ui components ---- //
vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div data-testid="card">{children}</div>,
  CardHeader: ({ children }: any) => <div data-testid="card-header">{children}</div>,
  CardContent: ({ children }: any) => <div data-testid="card-content">{children}</div>,
  CardFooter: ({ children }: any) => <div data-testid="card-footer">{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}))
vi.mock('@/components/ui/input', () => ({
  Input: (props: any) => <input {...props} data-testid="input" />,
}))

vi.mock('@/components/ui/label', () => ({
  Label: ({ children, ...props }: any) => <label {...props}>{children}</label>,
}))

vi.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}))
vi.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children }: any) => <div>{children}</div>,
  DialogTrigger: ({ children }: any) => <div>{children}</div>,
  DialogContent: ({ children }: any) => <div>{children}</div>,
  DialogHeader: ({ children }: any) => <div>{children}</div>,
  DialogTitle: ({ children }: any) => <h2>{children}</h2>,
  DialogDescription: ({ children }: any) => <p>{children}</p>,
  DialogFooter: ({ children }: any) => <div>{children}</div>,
  DialogClose: ({ children }: any) => <div>{children}</div>,
}))

vi.mock('@/components/ui/select', () => ({
  Select: ({ value, onValueChange, children, ...props }: any) => (
    <select value={value} onChange={(e) => onValueChange?.(e.target.value)} {...props}>
      {Children.map(children, (child: any) =>
        child.type === 'SelectItem' ? child : null
      )}
    </select>
  ),
  SelectItem: ({ children, ...props }: any) => <option {...props}>{children}</option>,
  // altri wrapper fuori dal select
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: ({ children }: any) => <div>{children}</div>,
  SelectContent: ({ children }: any) => <div>{children}</div>,
}))


let queryReturn: any = { data: { cabins: fakeCabins }, isLoading: false, error: null }

// Mock React Query
vi.mock("@tanstack/react-query", async () => {
  const actual = await vi.importActual("@tanstack/react-query")
  return {
    ...actual,
    useQuery: vi.fn(() => queryReturn),
    useMutation: vi.fn(() => ({
      mutate: (variables: any, callbacks: any) => {
        if (shouldFail) callbacks.onError?.(new Error("Server error"))
        else callbacks.onSuccess?.({ ...variables.data })
      },
    })),
  }
})

// Mock service cabine
vi.mock('@/service/cabin-admin', () => ({
  shipListCabins: vi.fn((shipId: string) => ({
    queryKey: ['ship-list-cabin', shipId],
    queryFn: () => Promise.resolve({ cabins: fakeCabins }),
  })),
  createCabinMutationOptions: vi.fn(() => ({
    mutationKey: ['create-cabin'],
    mutationFn: ({ data }: any) => Promise.resolve({ ...data }),
  })),
  updateCabinMutationOptions: vi.fn(() => ({
    mutationKey: ['update-cabin'],
    mutationFn: ({ data }: any) => Promise.resolve({ ...data }),
  })),
  deleteCabinMutationOptions: vi.fn(() => ({
    mutationKey: ['delete-cabin'],
    mutationFn: ({ cabin_id }: any) => Promise.resolve({ id: cabin_id }),
  })),
}))

// -------------------- TESTS: Load & Error states -------------------- //
describe("FormCabin Component - Load & Error states", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
    queryReturn = { data: { cabins: fakeCabins }, isLoading: false, error: null }
  })

  it("renders cabin list", () => {
    render(<FormCabin updateShipId="1" />)
    expect(screen.getByText("#101")).toBeInTheDocument()
    expect(screen.getByText("#102")).toBeInTheDocument()
  })

  it("handles loading state", async () => {
    queryReturn = { data: null, isLoading: true, error: null }
    render(<FormCabin updateShipId="1" />)
    await waitFor(() => {
      expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

  })

  it("handles error state", async () => {
    queryReturn = { data: null, isLoading: false, error: new Error("Oops") }
    render(<FormCabin updateShipId="1" />)
    await waitFor(() => {
      expect(screen.getByText(/oops/i)).toBeInTheDocument();
    });


  })
})

// -------------------- TESTS: Create -------------------- //
describe("FormCabin Component - Create", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
    queryReturn = { data: { cabins: fakeCabins }, isLoading: false, error: null }
  })

  it("handles success", async () => {
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getByText(/Add Cabin/i))
    fireEvent.change(screen.getByLabelText(/Number/i), { target: { value: "103" } })
    fireEvent.submit(screen.getByText(/Create/i).closest("form")!)
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Cabin created successfully!")
    })
  })

  it("handles failure", async () => {
    shouldFail = true
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getByText(/Add Cabin/i))
    fireEvent.change(screen.getByLabelText(/Number/i), { target: { value: "104" } })
    fireEvent.submit(screen.getByText(/Create/i).closest("form")!)
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Server error")
    })
  })
})

// -------------------- TESTS: Update -------------------- //
describe("FormCabin Component - Update", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
    queryReturn = { data: { cabins: fakeCabins }, isLoading: false, error: null }
  })

  it("handles success", async () => {
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getAllByText(/Update/i)[0])
    const input = screen.getByDisplayValue("101")
    fireEvent.change(input, { target: { value: "999" } })
    fireEvent.submit(screen.getByText(/Save/i).closest("form")!)
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Cabin updated successfully!")
    })
  })

  it("handles failure", async () => {
    shouldFail = true
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getAllByText(/Update/i)[0])
    const input = screen.getByDisplayValue("101")
    fireEvent.change(input, { target: { value: "999" } })
    fireEvent.submit(screen.getByText(/Save/i).closest("form")!)
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Server error")
    })
  })
})

// -------------------- TESTS: Delete -------------------- //
describe("FormCabin Component - Delete", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    shouldFail = false
    queryReturn = { data: { cabins: fakeCabins }, isLoading: false, error: null }
  })

  it("handles success", async () => {
    vi.spyOn(window, "confirm").mockReturnValueOnce(true)
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getAllByText(/Delete/i)[0])
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Cabin deleted successfully!")
    })
  })

  it("handles failure", async () => {
    shouldFail = true
    vi.spyOn(window, "confirm").mockReturnValueOnce(true)
    render(<FormCabin updateShipId="1" />)
    fireEvent.click(screen.getAllByText(/Delete/i)[0])
    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Server error")
    })
  })
})
