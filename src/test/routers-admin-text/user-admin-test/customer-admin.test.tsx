import { beforeEach, describe, it, vi, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Route } from "../../../routes/admin/users/customer/$customerId";
import { toast } from "sonner";
// -------------------- FAKE DATA -------------------- //


const fakeReservations = [
  {
    customer_id: '1',
    name_customer: 'Mario Rossi',
    reservation_id: 'r1',
    name_cruise: 'Mediterranean',
    cruise_id: 'c1',
    cabin_name: 'Suite 101',
    cabin_id: 'cab1',
    num_place: 2,
    cancelled: false,
  },
  {
    customer_id: '1',
    name_customer: 'Mario Rossi',
    reservation_id: 'r2',
    name_cruise: 'Caribbean',
    cruise_id: 'c2',
    cabin_name: 'Standard 102',
    cabin_id: 'cab2',
    num_place: 1,
    cancelled: true,
    cancelled_at: '2025-02-01T12:00:00Z',
  },
];
const fakeCustomer = {
  id: '1',
  email: 'customer@test.com',
  password: '123456',
  type_user: 'customer',
  is_enabled: true,
  created_at: '2025-01-01T12:00:00Z',
  updated_at: '2025-01-02T12:00:00Z',
  name_customer: 'Mario',
  surname: 'Rossi',
  date_birth: '1990-01-01',
  address_customer: 'Via Roma 1',
   reservations: fakeReservations
};
let shouldFail = false;

// -------------------- MOCKS -------------------- //
vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));



vi.mock("@tanstack/react-query", async () => {
  const actual = await vi.importActual("@tanstack/react-query");
  return {
    ...actual,
    useQuery: vi.fn(({ queryKey }: any) => {
      if (queryKey[0] === "customer-list-reservation") {
        return { data: fakeReservations, isLoading: false, error: null };
      }
      return { data: fakeCustomer, isLoading: false, error: null };
    }),
    useMutation:vi.fn(() => ({
        mutate: (_variables: any, { onSuccess, onError }: any) => {
          if (shouldFail) {
            onError?.({ message: "Errore durante l'eliminazione" });
          } else {
            onSuccess?.(_variables);
          }
        },
    })),
  };
});

vi.mock('@/components/ui/card', () => ({
  Card: ({ children }: any) => <div data-testid="card">{children}</div>,
  CardHeader: ({ children }: any) => <div data-testid="card-header">{children}</div>,
  CardContent: ({ children }: any) => <div data-testid="card-content">{children}</div>,
  CardFooter: ({ children }: any) => <div data-testid="card-footer">{children}</div>,
  CardTitle: ({ children }: any) => <h2>{children}</h2>,
  CardDescription: ({ children }: any) => <p>{children}</p>,
}));

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual('@tanstack/react-router');
  return {
    ...actual,
    createFileRoute: vi.fn((path) => vi.fn((options) => ({ path, options }))),
    Link: vi.fn(({ to, children }) => <a href={to}>{children}</a>),
  };
});

// -------------------- TESTS -------------------- //
// DOPO aggiungere controllo se la lista di cabine esiste anche se è vuota

  // -------------------- ROUTE CONFIGURATION -------------------- //
  describe('Route Configuration', () => {
    it('should be a valid route object', () => {
      expect(Route).toBeDefined()
      expect(typeof Route).toBe('object')
    })

    it('should have correct path', () => {
      expect(Route.path).toBe('/admin/users/customer/$customerId')
    })

    it('should have correct static data for breadcrumbs', () => {
      expect(Route.options.staticData).toEqual({ bread: { title: 'Customer Details' } })
    })

    it('should have a loader function', () => {
      expect(Route.options.loader).toBeDefined()
      expect(typeof Route.options.loader).toBe('function')
    })

    it('should have a main component', () => {
      expect(Route.options.component).toBeDefined()
      expect(typeof Route.options.component).toBe('function')
    })
  })

  // -------------------- ROUTE COMPONENT -------------------- //
describe('Customer Detail Route Component - Delete', () => {
  let Component: any;

  beforeEach(() => {
    vi.clearAllMocks();
    Component = Route.options.component!;
    (Route as any).useLoaderData = () => ({ customerId: '1' });
  });

  it('renders customer info and reservations', async () => {
    render(<Component />);
    await waitFor(() => {
      expect(screen.getByText(fakeCustomer.email)).toBeInTheDocument();expect(
      screen.getByText((content) => content.includes(fakeCustomer.name_customer!))).toBeInTheDocument();
      expect(screen.getByText(fakeReservations[0].name_cruise)).toBeInTheDocument();
    });
  });

  it('handles success toast on deletion', async () => {
    shouldFail = false; 
    render(<Component />);

    // trova e clicca il primo bottone Delete
    const deleteButton = screen.getAllByText("Delete")[0];
    fireEvent.click(deleteButton);

    // aspetta che il pulsante Conferma appaia nel DeactivateAlert
    const confirmButton = await screen.findByText("Confirm");

    // clicca su Conferma per chiamare onConfirmDelete
    fireEvent.click(confirmButton);

    // verifica che toast.success sia stato chiamato
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Reservation deleted successfully!");
    });
  });
  it('handles error toast on deletion', async () => {
    shouldFail = true; 
    render(<Component />);

    const deleteButtons = await screen.findAllByText("Delete");
    fireEvent.click(deleteButtons[0]);

    const confirmButton = await screen.findByText("Confirm");
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Errore durante l'eliminazione");
    });
  });

});
 

