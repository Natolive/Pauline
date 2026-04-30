// Shared motion variants for consistent animations across pages

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  visibleOnce: { opacity: 1, y: 0, transition: { duration: 500 } },
}

export const fadeIn = {
  initial: { opacity: 0 },
  visibleOnce: { opacity: 1, transition: { duration: 400 } },
}

export const fadeUpHero = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  enter: { opacity: 1, y: 0, transition: { duration: 550, delay } },
})

export const fadeUpItem = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  visibleOnce: { opacity: 1, y: 0, transition: { duration: 420, delay } },
})

export const fadeInItem = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.97 },
  visibleOnce: { opacity: 1, scale: 1, transition: { duration: 380, delay } },
})
