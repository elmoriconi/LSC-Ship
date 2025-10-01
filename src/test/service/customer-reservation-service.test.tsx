import { describe, it, expect, vi, beforeEach } from "vitest";


//--------------------------------FETCH RESERVATIONS--------------------------------
import { reservationQueryOptions } from "../../service/reservation-service";
describe("reservationQueryOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna queryOptions con queryKey ['reservation'] e enabled true se user presente", () => {
    const user = { id: "1", name: "Test User" } as any;
    const options = reservationQueryOptions(user);

    expect(options.queryKey).toEqual(["reservation"]);
    expect(typeof options.queryFn).toBe("function");
    expect(options.enabled).toBe(true);
  });

  //controllo user
  it("ritorna queryOptions con enabled false se user null", () => {
    const options = reservationQueryOptions(null);

    expect(options.queryKey).toEqual(["reservation"]);
    expect(typeof options.queryFn).toBe("function");
    expect(options.enabled).toBe(false);
  });

  it("fetchReservations fa la chiamata GET corretta e ritorna JSON", async () => {
    const mockReservations = [
      { id: "1", cruise_name: "Titanic" },
      { id: "2", cruise_name: "Bismarck" },
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockReservations,
    }) as any;

    const options = reservationQueryOptions({ id: "1" } as any);
    const result = await options.queryFn!({ queryKey: ["reservation"] } as any);

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost/api/v0/customers/reservations",
      { method: "GET", credentials: "include" }
    );

    expect(result).toEqual(mockReservations);
  });

  it("gestione errori se fetch fallisce", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = reservationQueryOptions({ id: "1" } as any);

    await expect(options.queryFn!({ queryKey: ["reservation"] } as any)).rejects.toThrow("Network error");
  });
});

//--------------------------------DETAILS RESERVATION----------------------------------
import { reservationDetailsQuery } from "../../service/reservation-service";

describe("reservationDetailsQuery", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna queryOptions con queryKey ['reservationID', resId]", () => {
    const resId = "1";
    const options = reservationDetailsQuery(resId);

    expect(options.queryKey).toEqual(["reservationID", resId]);
    expect(typeof options.queryFn).toBe("function");
  });

  it("fetchReservationDetails fa la chiamata GET corretta e ritorna JSON", async () => {
    const resId = "1";
    const mockData = {
      id: "1",
      cruise_name: "Titanic",
      user_name: "John Doe",
      guests: 2,
    };

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = reservationDetailsQuery(resId);
    const result = await options.queryFn!({ queryKey: ["reservationID", resId] } as any);
    expect(resId).toEqual("1");

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/reservation/${resId}`,
      { method: "GET", credentials: "include" }
    );
    expect(result).toEqual(mockData);
  });

  it("gestione errori se fetch fallisce", async () => {
    const resId = "1";
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = reservationDetailsQuery(resId);
    await expect(
      options.queryFn!({ queryKey: ["reservationID", resId] } as any)
    ).rejects.toThrow("Network error");
  });
});
