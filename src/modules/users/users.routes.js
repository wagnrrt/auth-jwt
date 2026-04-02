import { create as createUser } from "./users.controller.js"

export async function usersRoutes(app) {
  app.post('/users', createUser)
}
