import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Logger
app.use('*', logger(console.log));

// CORRECCIÓN: CORS debe ser extremadamente permisivo para evitar "Failed to fetch"
app.use(
  "*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "apikey", "x-client-info"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check
app.get("/make-server-6d3e70a5/health", (c) => c.json({ status: "ok" }));

/**
 * RUTAS DE RESERVAS
 * Se usa el prefijo /make-server-6d3e70a5 como indican las instrucciones
 */

// Obtener todas las reservas
app.get("/make-server-6d3e70a5/bookings", async (c) => {
  console.log("Procesando GET /bookings");
  try {
    const bookings = await kv.getByPrefix("booking:");
    return c.json(bookings || []);
  } catch (error) {
    console.error("Error en servidor (GET):", error);
    return c.json({ error: error.message }, 500);
  }
});

// Crear una reserva
app.post("/make-server-6d3e70a5/bookings", async (c) => {
  console.log("Procesando POST /bookings");
  try {
    const data = await c.req.json();
    if (!data.date || !data.slot) {
      return c.json({ error: "Datos incompletos" }, 400);
    }

    const key = `booking:${data.date}:${data.slot}`;
    
    // Verificar si ya existe
    const existing = await kv.get(key);
    if (existing) {
      return c.json({ error: "Este horario ya no está disponible." }, 400);
    }
    
    await kv.set(key, {
      ...data,
      id: `${data.date}:${data.slot}`,
      createdAt: new Date().toISOString()
    });
    
    return c.json({ success: true });
  } catch (error) {
    console.error("Error en servidor (POST):", error);
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);
