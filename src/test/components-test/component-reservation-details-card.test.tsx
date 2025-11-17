import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ReservationDetailsCard } from "../../routes/customers/reservations/-components/reservation-details-card";

// -------------------- MOCK COMPONENTS -------------------- //
// Mock del componente CancellationAlert
vi.mock("@/components/cancellation-alert", () => ({
  CancellationAlert: vi.fn(() => <div data-testid="cancellation-alert">Cancellation Alert</div>),
}));

// Mock dei componenti UI (Card, CardContent, ecc.)
vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: any) => <div data-testid="card">{children}</div>,
  CardContent: ({ children }: any) => <div data-testid="card-content">{children}</div>,
  CardDescription: ({ children }: any) => <div data-testid="card-description">{children}</div>,
  CardTitle: ({ children }: any) => <h2 data-testid="card-title">{children}</h2>,
}));

// Mock delle utility
vi.mock("@/lib/utils", () => ({
  parseStringToDate: (dateStr: string, _fmt: string) =>
    new Date(dateStr).toLocaleDateString("it-IT"),
}));

// Mock del Link di React Router
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: any) => <a href={to}>{children}</a>,
}));

// -------------------- MOCK DATA -------------------- //
// Dati finti coerenti con ReservationDetails
const fakeReservationDetails = {
  id: "res-123",
  cruise: {
    name_cruise: "Mediterranean Cruise",
    date_start: "2099-01-01T00:00:00Z",
    date_end: "2099-01-10T00:00:00Z",
    type_cruise: "Per famiglia" as const,
    img_url: "test.jpg",
  },
  status: "Active" as const,
  price: 1200,
  ship: {
    name_ship: "Costa Luminosa",
    gradoconf: "4" as const,
  },
  itinerary_id: "it-1",
  itinerary_name: "Mediterraneo Classico",
  cabins: [
    { num: "101", type_cabin: "doppia" as const },
    { num: "102", type_cabin: "singola" as const },
  ],
};

// -------------------- TEST SU RESERVATION DETAILS CARD -------------------- //
describe("ReservationDetailsCard", () => {
  // Pulizia dei mock prima di ogni test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ---- Test rendering dettagli crociera ---- //
  describe("Render cruise details", () => {
    it("renders cruise name, price and status correctly", () => {
      render(<ReservationDetailsCard reservation={{ ...fakeReservationDetails }} />);

      // Controllo nome crociera
      expect(screen.getByText(fakeReservationDetails.cruise.name_cruise)).toBeInTheDocument();


    // Controllo prezzo
    expect(
  screen.getByText((content) =>
    content.replace(/\u00A0/g, " ").includes("1.200,00")
  )
).toBeInTheDocument();


      // Controllo status
    expect(screen.getByText("ACTIVE")).toBeInTheDocument();
    });
  });

  // ---- Test rendering CancellationAlert ---- //
  describe("CancellationAlert visibility", () => {
    it("renders CancellationAlert if reservation is Active", () => {
      render(<ReservationDetailsCard reservation={{ ...fakeReservationDetails }} />);
      expect(screen.getByTestId("cancellation-alert")).toBeInTheDocument();
    });

    it("does NOT render CancellationAlert if reservation is Passed", () => {
      const passedReservation = {
        ...fakeReservationDetails,
        cruise: {
          ...fakeReservationDetails.cruise,
          date_start: "2000-01-01T00:00:00Z",
          date_end: "2000-01-10T00:00:00Z",
        },
        status: "Passed" as const,
      };

      render(<ReservationDetailsCard reservation={passedReservation} />);
      expect(screen.queryByTestId("cancellation-alert")).not.toBeInTheDocument();
      expect(screen.getByText("PASSED")).toBeInTheDocument();
    });

    it("renders Cancelled status without CancellationAlert", () => {
      const cancelledReservation = {
        ...fakeReservationDetails,
        status: "Cancelled" as const,
      };

      render(<ReservationDetailsCard reservation={cancelledReservation} />);
      expect(screen.getByText("CANCELLED")).toBeInTheDocument();
      expect(screen.queryByTestId("cancellation-alert")).not.toBeInTheDocument();
    });
  });

  // ---- Test stelle nave ---- //
  describe("Ship stars rendering", () => {
    it("renders correct number of filled and empty stars", () => {
      render(
        <ReservationDetailsCard
          reservation={{
            ...fakeReservationDetails,
            ship: { ...fakeReservationDetails.ship, gradoconf: "3" as const },
          }}
        />
      );

      const filledStars = screen.getAllByAltText("filled star");
      const emptyStars = screen.getAllByAltText("empty star");

      expect(filledStars).toHaveLength(3);
      expect(emptyStars).toHaveLength(2);
    });
  });

  // ---- Test fallback immagine ---- //
  describe("Image fallback", () => {
    it("fallbacks to placeholder if image fails to load", () => {
      render(<ReservationDetailsCard reservation={{ ...fakeReservationDetails }} />);
      const img = screen.getAllByRole("img")[0]; // prende la prima immagine

      fireEvent.error(img);
      expect(img).toHaveAttribute("src", "/placeholder.png");

    });
  });
});
