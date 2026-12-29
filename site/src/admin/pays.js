// Nom du pays en français à partir de son code (MA, FR…)
let noms
export const nomPays = (code) => {
  if (!code || code === 'XX') return 'Inconnu'
  try { noms ??= new Intl.DisplayNames(['fr'], { type: 'region' }); return noms.of(code) } catch { return code }
}
