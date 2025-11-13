import { describe, it, expect, vi, beforeEach } from "vitest";

//--------------------------------LIST DESTINATION--------------------------------

import { destinationsQueryOptions } from "../../service/destination-admin";
describe("destinationsQueryOptions", () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    //controllo struttura destinationsQueryOptions
    it("ritorna queryOptions con queryKey ['destinations']", () => {
        const options = destinationsQueryOptions();
        expect(options.queryKey).toEqual(["destinations"]);
        expect(typeof options.queryFn).toBe("function");
    });

    //verifica chiamata fetch
    it("fetchDestinations fa la chiamata a /api/v0/destination e ritorna JSON", async () => {
        const mockData = [{ id: 1, name: "New York" }];

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        });

        const options = destinationsQueryOptions();
        const result = await options.queryFn!({ queryKey: ["destinations"] } as any);

        expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/destination", {
            method: "GET",
            credentials: "include",
        });
        expect(result).toEqual(mockData);
    });

    //controllo errori
    it("gestione errori se fetch fallisce", async () => {
        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
        const options = destinationsQueryOptions();
        await expect(options.queryFn!({ queryKey: ["destinations"] } as any)).rejects.toThrow("Network error");
    });
});

//--------------------------------DETAIL DESTINATION-----------------------------

import { destinationDetailQuery } from "../../service/destination-admin";
describe("destinationDetailQuery", () => {
    it("ritorna queryOptions con queryKey ['destination', id]", () => {
        const id = "1";
        const options = destinationDetailQuery(id);
        expect(options.queryKey).toEqual(["destination", id]);
        expect(typeof options.queryFn).toBe("function");
    });
    it("fetchDestination fa la chiamata a /api/v0/destination/:id e ritorna JSON", async () => {
        const id = "1";
        const mockData = { id: 1, name: "New York" };

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        });

        const options = destinationDetailQuery(id);
        const result = await options.queryFn!({ queryKey: ["destination", id] } as any);

        expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/destination/${id}`, {
            method: "GET",
            credentials: "include",
        });
        expect(result).toEqual(mockData);
    });
    it("gestione errori se fetch fallisce", async () => {
        const id = "1";
        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
        const options = destinationDetailQuery(id);
        await expect(options.queryFn!({ queryKey: ["destination", id] } as any)).rejects.toThrow("Network error");

    })
});

//--------------------------------CREATE DESTINATION----------------------------------

import { createDestinationMutationOptions } from "../../service/destination-admin";
describe("createDestinationMutationOptions", () => {
    it("ritorna mutationOptions con mutationKey ['createDestination']", () => {
        const options = createDestinationMutationOptions();
        expect(options.mutationKey).toEqual(["create-destination"]);
        expect(typeof options.mutationFn).toBe("function");
    });
    it("fetchDestination fa la chiamata a /api/v0/destination e ritorna JSON", async () => {
        const data = { name: "New York" };
        const mockData = {  ...data };

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        });

        const options = createDestinationMutationOptions();
        const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
        const result = await mutationFn!({data});
        expect(data).toHaveProperty("name");

        expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/destination", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(data),
        });
        expect(result).toEqual(mockData);
    });
    it("gestione errori se fetch fallisce", async () => {
        const data = { name: "New York" };
        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
        const options = createDestinationMutationOptions();

        const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
        await expect(mutationFn!({data})).rejects.toThrow("Network error");
    });
});

//--------------------------------UPDATE DESTINATION----------------------------------

import { updateDestinationMutationOptions } from "../../service/destination-admin";
describe("updateDestinationMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['update-destination']", () => {
    const options = updateDestinationMutationOptions();
    expect(options.mutationKey).toEqual(["update-destination"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("updateDestination fa la chiamata PUT corretta e ritorna JSON", async () => {
    const destination_id = "1";
    const data = { name: "New York Updated" };
    const mockData = { id: 1, ...data };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const options = updateDestinationMutationOptions();
    const input = { destination_id, data };
    const mutationFn = options.mutationFn! as (args: { destination_id: string; data: any }) => Promise<any>;
    const result = await mutationFn!(input);

    // Controllo input "staccato"
    expect(input.destination_id).toBe("1");
    expect(input.data).toEqual({ name: "New York Updated" });

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/destination/${destination_id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      }
    );

    expect(result).toEqual(mockData);
  });

  it("gestione errori se fetch fallisce", async () => {
    const destination_id = "1";
    const data = { name: "New York Updated" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = updateDestinationMutationOptions();
    const mutationFn = options.mutationFn! as (args: { destination_id: string; data: any }) => Promise<any>;
    await expect(mutationFn!({ destination_id, data })).rejects.toThrow("Network error");
  });
});


//--------------------------------DELETE DESTINATION----------------------------------

import { deleteDestinationMutationOptions } from "../../service/destination-admin";
describe("deleteDestinationMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['delete-destination']", () => {
    const options = deleteDestinationMutationOptions();
    expect(options.mutationKey).toEqual(["delete-destination"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("deleteDestination fa la chiamata DELETE corretta e ritorna la destinazione con is_enabled: true", async () => {
    const destination_id = "1";

    const mockResponse = {
      id: destination_id,
      name: "New York",
      is_enabled: true,
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = deleteDestinationMutationOptions();
    const input = "1";
    const mutationFn = options.mutationFn! as (args: { destination_id: string }) => Promise<any>;
    const result = await mutationFn!({ destination_id });

    expect(input).toEqual(destination_id );

    expect(global.fetch).toHaveBeenCalledWith(
      `http://localhost/api/v0/destination/${destination_id}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(destination_id),
      }
    );

    expect(result).toEqual(mockResponse);
    expect(result.is_enabled).toBe(true);
  });

  it("gestione errori se fetch fallisce", async () => {
    const destination_id = "1";
    const input = { destination_id };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = deleteDestinationMutationOptions();
    const mutationFn = options.mutationFn! as (args: { destination_id: string }) => Promise<any>;
    await expect(mutationFn!(input)).rejects.toThrow("Network error");
  });
});


//--------------------------------LIST PLACES DESTINATION----------------------------------

import { destinationsListPlaces } from "../../service/destination-admin";
describe("destinationsListPlaces", () => {
    it("ritorna mutationOptions con mutationKey ['destination-list-place']", () => {
        const destination_id = "1";
        const options = destinationsListPlaces(destination_id);
        expect(options.queryKey).toEqual(["destination-list-place", destination_id]);
        expect(typeof options.queryFn).toBe("function");
    });

    it("fetchDestination fa la chiamata a /api/v0/destination/:id e ritorna JSON", async () => {
        const destination_id = "1";
        const mockData = { id: 1, name: "New York" };

        // Mock di fetch
        global.fetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => mockData,
        });

        const options = destinationsListPlaces(destination_id);
        const result = await options.queryFn!({ queryKey: ["destination-list-place", destination_id] } as any);

        expect(global.fetch).toHaveBeenCalledWith(`http://localhost/api/v0/destination/${destination_id}/places`, {
            method: "GET",
            credentials: "include",
        });
        expect(result).toEqual(mockData);
    });
    it("gestione errori se fetch fallisce", async () => {
        const destination_id = "1";
        global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;
        const options = destinationsListPlaces(destination_id);
        await expect(options.queryFn!({queryKey: ["destination-list-place", destination_id] }as any)).rejects.toThrow("Network error");
    });
})

//--------------------------------FILTER DESTINATION----------------------------------
import { filterDestinationMutationOptions } from "../../service/destination-admin";

describe("filterDestinationMutationOptions", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("ritorna mutationOptions con mutationKey ['filter-destination']", () => {
    const options = filterDestinationMutationOptions();
    expect(options.mutationKey).toEqual(["filter-destination"]);
    expect(typeof options.mutationFn).toBe("function");
  });

  it("filterDestination fa la chiamata POST corretta e ritorna JSON", async () => {
    // Filtri da inviare
    const input = { column_search: "name", text: "New York", column_sort: "string", order: "asc" };

    // Dati di ritorno dal backend
    const mockResponse = { id: 1, name: "New York" };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    }) as any;

    const options = filterDestinationMutationOptions();
    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    const result = await mutationFn!({ data: input });

    expect(global.fetch).toHaveBeenCalledWith("http://localhost/api/v0/destination/filter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });

    expect(result).toEqual(mockResponse);
  });

  it("gestione errori se fetch fallisce", async () => {
    const input = { column_search: "name", text: "New York", column_sort: "string", order: "asc" };

    global.fetch = vi.fn().mockRejectedValue(new Error("Network error")) as any;

    const options = filterDestinationMutationOptions();

    const mutationFn = options.mutationFn! as (args: { data: any }) => Promise<any>;
    await expect(mutationFn!({ data: input })).rejects.toThrow("Network error");
  });
});
