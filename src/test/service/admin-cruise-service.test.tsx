import { describe, it, expect, vi, beforeEach } from "vitest";

//--------------------------------LIST CRUISE--------------------------------

import { cruisesQueryOptions } from "../../service/cruise-admin-service";
describe("cruisesQueryOptions", () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    //controllo struttura cruisesQueryOptions
    it("ritorna queryOptions con queryKey ['cruises']", () => {
        const options = cruisesQueryOptions();
        expect(options.queryKey).toEqual(["cruises"]);
        expect(typeof options.queryFn).toBe("function");
    });

    //verifica chiamata fetch
  it("fetchcruisess fa la chiamata a /api/v0/cruise e ritorna JSON", async () => {
    const mockData = [
  {
    id: "05d6f0d8-0f4c-4ad4-89d5-49e4478ae552",
    created_at: "2025-10-01T09:56:49.786642",
    updated_at: "2025-10-01T09:56:49.786654",
    name_cruis: "Caribbean Getaway",
    date_start: "2025-09-26T09:57:38.834375",
    date_end: "2025-10-03T09:57:38.834375",
    type_cruise: "Per famiglia e bambini",
    img_url: null,
    is_enabled: true,
    itinerary_id: "d5b51e10-2f39-470e-a376-4495226db5d6",
    ship: {
      id: "ae60496a-f5f2-4b3b-82fb-176d71ae42fc",
      name_ship: "Bismarck ",
      gradoconf: "5",
      is_enabled: true
    },
    lowest_price: 2.26,
    highest_price: null
  },
  {
    id: "6c2f7c2d-9500-4597-980a-7286b65af5a3",
    created_at: "2025-10-01T09:56:49.791344",
    updated_at: "2025-10-01T09:56:49.791355",
    name_cruise: "Mediterranean Odyssey",
    date_start: "2025-10-06T09:57:38.834375",
    date_end: "2025-10-16T09:57:38.834375",
    type_cruise: "Per famiglia e bambini",
    img_url: null,
    is_enabled: true,
    itinerary_id: "83bb5e14-ee68-4087-9b50-80e17e124ad8",
    ship: {
      id: "fdbd0728-4044-4dc0-8519-2405b7788feb",
      name_ship: "Santa Maria",
      gradoconf: "4",
      is_enabled: true
    },
    lowest_price: 14.04,
    highest_price: null
  },
];

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    }) as any;

    const options = cruisesQueryOptions();
    const result = await options.queryFn!({ queryKey: ["cruises"] } as any);


    expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/cruise", {
      method: "GET",
      credentials: "include",
    });
    expect(result).toEqual(mockData);
  });
});

//--------------------------------DETAILS CRUISE-----------------------------

import { cruiseDetailQuery } from "../../service/cruise-admin-service";
describe("cruiseDetailQuery", () => {
    it("ritorna queryOptions con queryKey ['cruise', id]", () => {
        const id = "1";
        const options = cruiseDetailQuery(id);
        expect(options.queryKey).toEqual(["cruise", id]);
        expect(typeof options.queryFn).toBe("function");
    });

    it("fetchCruise fa la chiamata a /api/v0/cruise/${id} e ritorna JSON", async () => {
        const id = "1";
        const mockData = {
            id: "1",
            name_cruise: "Titanic",
            type_cruise: "Cruise",
            date_start: "2025-09-30T00:00:00.000Z",
            date_end: "2025-10-05T00:00:00.000Z",
        };

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        }) as any;

        const options = cruiseDetailQuery(id);
        const result = await options.queryFn!({ queryKey: ["cruise", id] } as any);

        expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/cruise/${id}`, {
            method: "GET",
            credentials: "include",
        });
        expect(result).toEqual(mockData);
    });

    // Controllo gestione errori
    it("gestione errori se fetch fallisce", async () => {
        const id = "1";
        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

        const options = cruiseDetailQuery(id);
        await expect(options.queryFn!({ queryKey: ["cruise", id] } as any)).rejects.toThrow("Network error");
        })
});

//--------------------------------CREATE CRUISE----------------------------------

import { createCruiseMutationOptions } from "../../service/cruise-admin-service";
describe("createCruiseMutationOptions", () => {
    it("ritorna mutationOptions con mutationKey 'createCruise'", () => {
        const options = createCruiseMutationOptions();
        expect(options.mutationKey).toEqual(["create-cruise"]);
        expect(typeof options.mutationFn).toBe("function");
    });

    it("fetchCruise fa la chiamata a /api/v0/cruise e ritorna JSON", async () => {
        const data = {
            name_cruise: "Titanic",
            type_cruise: "Cruise",
            date_start: "2025-09-30T00:00:00.000Z",
            date_end: "2025-10-05T00:00:00.000Z",
        };

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => data,
        }) as any;
        const options = createCruiseMutationOptions();
        const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
        const result = await mutationFn({ data });


        expect(data).toHaveProperty("name_cruise");
        expect(data).toHaveProperty("type_cruise");
        expect(data).toHaveProperty("date_start");
        expect(data).toHaveProperty("date_end");

        expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/cruise`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(data),
        });
        expect(result).toEqual(data);
    });

    // Controllo gestione errori
    it("gestione errori se fetch fallisce", async () => {
        const data = {
            name_cruise: "Titanic",
            type_cruise: "Cruise",
            date_start: "2025-09-30T00:00:00.000Z",
            date_end: "2025-10-05T00:00:00.000Z",
        };

        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

        const options = createCruiseMutationOptions();
        const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
        await expect(mutationFn({ data })).rejects.toThrow("Network error");

    });
});

//--------------------------------UPDATE CRUISE----------------------------------

import { updateCruiseMutationOptions } from "../../service/cruise-admin-service";
describe("updateCruiseMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['update-cruise']", () => {
    const options = updateCruiseMutationOptions();
    expect(options.mutationKey).toEqual(["update-cruise"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("updateCruise fa la chiamata PUT corretta e ritorna JSON", async () => {
    const cruise_id = "1";
    const data = {
      name_cruise: "Titanic Updated",
      type_cruise: "Cruise",
      date_start: "2025-09-30T00:00:00.000Z",
      date_end: "2025-10-05T00:00:00.000Z",
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    }) as any;

    const options = updateCruiseMutationOptions();
    const input = {
      name_cruise: "Titanic Updated",
      type_cruise: "Cruise",
      date_start: "2025-09-30T00:00:00.000Z",
      date_end: "2025-10-05T00:00:00.000Z",
    };
    
    const mutationFn = options.mutationFn! as (args: { cruise_id: string, data: any }) => Promise<any>;
    const result = await mutationFn!({ cruise_id, data });

    // Controllo input "staccato"
    expect(cruise_id).toBe("1");
    expect(data).toEqual(input);

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/cruise/${cruise_id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      }
    );

    expect(result).toEqual(data);
  });

  it("gestione errori se fetch fallisce", async () => {
    const cruise_id = "1";
    const data = {
      name_cruise: "Titanic Updated",
      type_cruise: "Cruise",
      date_start: "2025-09-30T00:00:00.000Z",
      date_end: "2025-10-05T00:00:00.000Z",
    };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = updateCruiseMutationOptions();
    const mutationFn = options.mutationFn! as (args: { cruise_id: string, data: any }) => Promise<any>;
    await expect(mutationFn!({ cruise_id, data })).rejects.toThrow("Network error");
  });
});


//--------------------------------DELETE CRUISE----------------------------------

import { deleteCruiseMutationOptions } from "../../service/cruise-admin-service";
describe("deleteCruiseMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['delete-cruise']", () => {
    const options = deleteCruiseMutationOptions();
    expect(options.mutationKey).toEqual(["delete-cruise"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("deleteCruise fa la chiamata DELETE corretta e ritorna la crociera con is_enabled: true", async () => {
    const cruise_id = "1";

    const mockResponse = {
      id: cruise_id,
      name_cruise: "Titanic",
      is_enabled: true,
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = deleteCruiseMutationOptions();
    const input = "1";
    const mutationFn = options.mutationFn! as (args: { cruise_id: string }) => Promise<any>;
    const result = await mutationFn!({ cruise_id });

    expect(input).toEqual( cruise_id );

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/cruise/${cruise_id}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(cruise_id),
      }
    );

    expect(result).toEqual(mockResponse);
    expect(result.is_enabled).toBe(true);
  });

  it("gestione errori se fetch fallisce", async () => {
    const cruise_id = "1";
    const input = { cruise_id };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = deleteCruiseMutationOptions();
    const mutationFn = options.mutationFn! as (args: { cruise_id: string }) => Promise<any>;
    await expect(mutationFn!(input)).rejects.toThrow("Network error");
  });
});

//--------------------------------FILTER CRUISE----------------------------------

import { filterCruiseMutationOptions } from "../../service/cruise-admin-service";
describe("filterCruiseMutationOptions", () => {
  it("ritorna mutationOptions con mutationKey 'filterCruise'", () => {
    const options = filterCruiseMutationOptions();
    expect(options.mutationKey).toEqual(["filter-cruise"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("fetchCruise fa la chiamata a /api/v0/cruise/filter e ritorna JSON", async () => {
    // Filtri da inviare al backend
    const input = {
      column_search: "name_cruise",
      text: "Tit",
      column_sort: "string",
      order: "asc",
    };

    // Dati che il backend restituisce
    const data = {
      name_cruise: "Titanic",
      type_cruise: "Cruise",
      date_start: "2025-09-30T00:00:00.000Z",
      date_end: "2025-10-05T00:00:00.000Z",
    };

    // Mock di fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    }) as any;

    const options = filterCruiseMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    const result = await mutationFn!({ data: input });

    expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/cruise/filter`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(input),
      }
    );
    expect(result).toEqual(data);
  });

  // Controllo gestione errori
  it("gestione errori se fetch fallisce", async () => {
    const input = {
      column_search: "name_cruise",
      text: "Tit",
      column_sort: "string",
      order: "asc",
    };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = filterCruiseMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    await expect(mutationFn!({ data: input })).rejects.toThrow(
      "Network error"
    );
  });
});
