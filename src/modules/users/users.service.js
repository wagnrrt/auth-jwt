import bcrypt from 'bcrypt'

export const createUser = async (db, name, email, password) => {
  const hash = await bcrypt.hash(password, 10)

  try {
    await db.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hash]
    )
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      throw new Error('email already exists')

    throw err
  }
}

export const getMe = async (db, id) => {
  const [rows] = await db.query(
    'SELECT id, name, email FROM users WHERE id = ?',
    [id]
  )

  return rows[0]
}
