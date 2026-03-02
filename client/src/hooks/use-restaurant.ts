import { useQuery } from "@tanstack/react-query";
import { api, buildUrl, type MenuItem, type LunchResponse, type PicoYPlacaResponse } from "@shared/routes";
import { z } from "zod";

/**
 * Utility to safely parse with Zod and log detailed errors if the API contract mismatches.
 */
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useMenu() {
  return useQuery({
    queryKey: [api.menu.list.path],
    queryFn: async () => {
      const res = await fetch(api.menu.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch menu items");
      const data = await res.json();
      return parseWithLogging(api.menu.list.responses[200], data, "menu.list");
    },
  });
}

export function useAlmuerzo(plato: string) {
  return useQuery({
    // Only run this query if a valid plato string is provided
    queryKey: [api.menu.getLunch.path, plato],
    enabled: !!plato && plato.trim().length > 0,
    retry: false, // Don't retry on 404s (e.g. plate not found)
    queryFn: async () => {
      const url = buildUrl(api.menu.getLunch.path, { plato });
      const res = await fetch(url, { credentials: "include" });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 404) {
          // If 404, we throw the structured error so the UI can catch it cleanly
          const errorData = parseWithLogging(api.menu.getLunch.responses[404], data, "menu.getLunch.error");
          throw new Error(errorData.error);
        }
        throw new Error("Failed to fetch lunch details");
      }
      
      return parseWithLogging(api.menu.getLunch.responses[200], data, "menu.getLunch");
    },
  });
}

export function usePicoYPlaca(enabled: boolean = false) {
  return useQuery({
    queryKey: [api.picoYPlaca.check.path],
    enabled: enabled,
    queryFn: async () => {
      const res = await fetch(api.picoYPlaca.check.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to check Pico y Placa");
      const data = await res.json();
      return parseWithLogging(api.picoYPlaca.check.responses[200], data, "picoYPlaca.check");
    },
  });
}
