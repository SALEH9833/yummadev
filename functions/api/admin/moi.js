// GET /api/admin/moi : qui est connecté, et quand chaque partie a été modifiée
import { lireDates, json } from '../../../lib/stock.js'

export async function onRequestGet({ env, data }) {
  return json({ email: data.email, base: Boolean(env.DB), modifs: await lireDates(env.DB) })
}
