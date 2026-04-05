import { JOSEError } from "jose/errors"
import { ZodError } from "zod"

export async function errorHandler(app) {
  app.setErrorHandler((err, req, res) => {
    if (err instanceof ZodError) {
      return res.code(400).send({
        error: 'invalid request data',
        // details: err.issues
      })
    }

    if (err instanceof JOSEError) {
      return res.code(401).send({
        error: 'unauthorized',
        // details: err.issues
      })
    }

    return res.code(500).send({
      error: 'internal server error'
    })
  })
}
