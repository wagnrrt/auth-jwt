import { login } from "./auth.controller.js";

export async function authRoutes(app) {
  app.post('/login', login)
}
