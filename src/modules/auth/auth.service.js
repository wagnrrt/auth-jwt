import bcrypt from 'bcrypt'
import { generateTokens, verifyToken } from '../../lib/jwt.js'

export const loginUser = async (db, email, password) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ?',
    [email]
  )

  const user = rows[0]
  if (!user) throw new Error('invalid credentials')

  const isPasswordValid = await bcrypt.compare(password, user.password)
  if (!isPasswordValid) throw new Error('invalid credentials')

  return generateTokens(user.id)
}

export const refreshSession = async (token) => {
  const payload = await verifyToken(token, 'refresh')
  return generateTokens(payload.sub)
}
