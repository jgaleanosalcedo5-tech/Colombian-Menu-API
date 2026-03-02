import { z } from 'zod';
import { insertMenuItemSchema, menuItems } from './schema';

export const errorSchemas = {
  notFound: z.object({ error: z.string() }),
};

export const api = {
  menu: {
    list: {
      method: 'GET' as const,
      path: '/api/menu' as const,
      responses: {
        200: z.array(z.custom<typeof menuItems.$inferSelect>()),
      },
    },
    getLunch: {
      method: 'GET' as const,
      path: '/api/almuerzo/:plato' as const,
      responses: {
        200: z.object({
          restaurante: z.string(),
          pedido: z.string(),
          valor: z.string(),
          mensaje: z.string()
        }),
        404: errorSchemas.notFound,
      }
    }
  },
  picoYPlaca: {
    check: {
      method: 'GET' as const,
      path: '/api/pico-y-placa' as const,
      responses: {
        200: z.object({
          mensaje: z.string(),
          resultado: z.string()
        })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type MenuItem = typeof menuItems.$inferSelect;
export type LunchResponse = z.infer<typeof api.menu.getLunch.responses[200]>;
export type PicoYPlacaResponse = z.infer<typeof api.picoYPlaca.check.responses[200]>;
