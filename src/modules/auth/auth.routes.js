import { login, refresh } from "./auth.controller.js";

export async function authRoutes(app) {
  app.post('/login', login)
  app.post('/refresh', refresh)
}
