// Une ligne par jour sur la période (les jours sans visite valent 0)
export function remplir(parJour, n = 30) {
  const m = Object.fromEntries(parJour.map((j) => [j.jour, j.nombre]))
  return Array.from({ length: n }, (_, k) => {
    const d = new Date(Date.now() - (n - 1 - k) * 864e5).toISOString().slice(0, 10)
    return { jour: d, nombre: m[d] || 0 }
  })
}

