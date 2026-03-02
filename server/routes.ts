import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed initial data if empty
  const items = await storage.getMenuItems();
  if (items.length === 0) {
    await storage.createMenuItem({ slug: "ejecutivo", name: "Ejecutivo", price: 12000, description: "Sopa, principio, carne, arroz, ensalada y jugo" });
    await storage.createMenuItem({ slug: "bandeja_paisa", name: "Bandeja Paisa", price: 25000, description: "Frijoles, chicharrón, carne molida, huevo, plátano maduro" });
    await storage.createMenuItem({ slug: "sobrebarriga", name: "Sobrebarriga en salsa", price: 18000, description: "Sobrebarriga con papa chorreada y arroz" });
    await storage.createMenuItem({ slug: "pony_malta", name: "Pony Malta", price: 35000, description: "Bebida a base de malta (¡carísima!)" });
  }

  // Get menu
  app.get(api.menu.list.path, async (req, res) => {
    const items = await storage.getMenuItems();
    res.json(items);
  });

  // Calculate lunch price
  app.get(api.menu.getLunch.path, async (req, res) => {
    const plato = req.params.plato.toLowerCase();
    const item = await storage.getMenuItemBySlug(plato);
    
    if (item) {
      res.json({
        restaurante: "El Sabor de la Abuela",
        pedido: item.name,
        valor: `$${item.price.toLocaleString('es-CO')} COP`,
        mensaje: "¡Buen provecho, patrón!"
      });
    } else {
      res.status(404).json({ error: "Ese plato no lo tenemos hoy, sumercé" });
    }
  });

  // Pico y Placa checker
  app.get(api.picoYPlaca.check.path, (req, res) => {
    res.json({
      mensaje: "🚗 Revisando el calendario de la Alcaldía...",
      resultado: "¡Hoy mejor use Transmilenio o pida un taxi!"
    });
  });

  return httpServer;
}
