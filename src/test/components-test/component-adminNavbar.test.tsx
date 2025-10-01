
import { beforeEach, describe, it, vi, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AdminNavbar } from "../../components/AdminNavbar";
import { toast } from "sonner";

// -------------------- MOCKS -------------------- //
const mockNavigate = vi.fn();
const mockLogout = vi.fn();
let shouldFail = false;

// flatRoutes finto per test filtri
const baseRoutes = [
  { 
    id: "admin", 
    fullPath: "/admin", 
    options: { staticData: { bread: { title: "Homepage" }, isLayout: false } } 
  },
  { 
    id: "users", 
    fullPath: "/admin/users", 
    options: { staticData: { bread: { title: "Users" } } } 
  },
  { 
    id: "hidden", 
    fullPath: "/admin/_hidden", 
    options: { staticData: { bread: { title: "/_Hidden" } } } 
  },
  { 
    id: "update", 
    fullPath: "/admin/users/update", 
    options: { staticData: { bread: { title: "Update User" } } } 
  },
  { 
    id: "customer", 
    fullPath: "/admin/customer", 
    options: { staticData: { bread: { title: "Customer" } } } 
  },
];

vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => mockNavigate,
  useRouter: () => ({
    flatRoutes: baseRoutes,
  }),
  useLocation: () => ({ pathname: "/admin/users" }),
  Outlet: () => <div data-testid="outlet" />,
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));

vi.mock("@/components/ui/sidebar", () => ({
  SidebarTrigger: () => <div data-testid="sidebar-trigger" />,
}));

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

vi.mock("@/integrations/auth/auth-provider", () => ({
  useAuth: () => ({ logout: mockLogout }),
}));

vi.mock("@tanstack/react-query", () => ({
  useMutation: (options: any) => ({
    mutate: async () => {
      try {
        if (shouldFail) {
          throw new Error("Error while logging out");
        }
        await options.mutationFn?.();   // chiama logout
        options.onSuccess?.(); // triggera navigazione
      } catch (e) {
        options.onError?.(e);
      }
    },
  }),
}));

// Mock GenericBreadcrumb 
let lastBreadcrumbItems: any[] = [];
vi.mock("../../components/generic-breadcrumbs", () => ({
  GenericBreadcrumb: ({ items }: any) => {
    lastBreadcrumbItems = items;
    return <nav data-testid="breadcrumb">{items.map((i: any) => i.label).join(" > ")}</nav>;
  },
}));

// -------------------- TESTS -------------------- //
describe("AdminNavbar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    shouldFail = false;
    lastBreadcrumbItems = [];
  });

it("renders breadcrumb, text, and outlet", () => {
  render(<AdminNavbar text="Dashboard" />);
  // testo principale del navbar
  expect(screen.getByText("Dashboard")).toBeInTheDocument();
  // breadcrumb come testo concatenato
  const breadcrumb = screen.getByTestId("breadcrumb");
  expect(breadcrumb).toHaveTextContent("Users");
  expect(breadcrumb).toHaveTextContent("Homepage");
  // Outlet
  expect(screen.getByTestId("outlet")).toBeInTheDocument();
});


  it("calls logout and navigates on success", async () => {
    render(<AdminNavbar text="Dashboard" />);
    fireEvent.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(mockLogout).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith({ to: "/" });
    });
  });

  it("shows toast error if logout fails", async () => {
    shouldFail = true;
    render(<AdminNavbar text="Dashboard" />);
    fireEvent.click(screen.getByText("Logout"));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Error while logging out");
    });
  });

it("applies filters correctly", () => {
  render(<AdminNavbar text="Dashboard" />);

  const breadcrumb = screen.getByTestId("breadcrumb");
  expect(breadcrumb).toHaveTextContent("Homepage");
  expect(breadcrumb).toHaveTextContent("Users");

  // filtrati
  expect(breadcrumb).not.toHaveTextContent("/_Hidden");
  expect(breadcrumb).not.toHaveTextContent("Update User");
  expect(breadcrumb).not.toHaveTextContent("Customer");
});


  //controllo isCurrent
  it("marks the last breadcrumb as current", () => {
    render(<AdminNavbar text="Dashboard" />);
    const last = lastBreadcrumbItems[lastBreadcrumbItems.length - 1];
    expect(last.isCurrent).toBe(true);
    expect(last.label).toBe("Users");
  });
});
