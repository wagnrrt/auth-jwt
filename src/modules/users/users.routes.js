import { verifyAccessToken } from "../../hooks/verify.jwt.js"
import { create, me } from "./users.controller.js"

export async function usersRoutes(app) {
  app.get('/users/me', { preHandler: verifyAccessToken }, me)
  app.post('/users', create)
}
