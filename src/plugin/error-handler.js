import { ZodError } from "zod"

export async function errorHandler(app) {
  app.setErrorHandler((err, req, res) => {
    if (err instanceof ZodError) {
      return res.status(400).send({
        error: 'invalid request data',
        details: err.issues
      })
    }

    return res.status(500).send({
      error: 'internal server error'
    })
  })
}
