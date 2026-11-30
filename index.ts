import { Hono } from "hono";

const app = new Hono();
app.get("/greet/:name", (c) =>
  c.json({ message: `Hello, ${c.req.param("name")}!` }),
);
app.get("/healthz", (c) => c.text("ok"));

export default {
  hostname: "0.0.0.0",
  port: Number(process.env.PORT ?? 8080),
  fetch: app.fetch,
};
