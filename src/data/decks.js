import manifest from './manifest.json'

const deckModules = import.meta.glob('./decks/*.json', { eager: true })

function loadCards(archivo) {
  const mod = deckModules[`./decks/${archivo}`]
  return mod ? mod.default : []
}

export const decks = manifest.decks
  .filter((d) => !d.pendiente)
  .sort((a, b) => a.orden - b.orden)
  .map((d) => {
    const cards = loadCards(d.archivo)
    return {
      ...d,
      slug: cards[0]?.deck ?? d.id,
      cards,
    }
  })

export const allCards = decks.flatMap((d) => d.cards)

export const cardsById = Object.fromEntries(allCards.map((c) => [c.id, c]))

export const deckBySlug = Object.fromEntries(decks.map((d) => [d.slug, d]))

export const projectOrigins = [...new Set(allCards.map((c) => c.proyecto_origen))].sort()
