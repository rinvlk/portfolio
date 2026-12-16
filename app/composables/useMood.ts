import type { TMood } from '~/types/work'

export const MOOD_STORAGE_KEY = 'jk-mood'

// Runs in <head> before the first paint, so a saved soft mood never flashes dark
export const MOOD_SCRIPT = `try{if(localStorage.getItem('${MOOD_STORAGE_KEY}')==='soft')document.documentElement.dataset.mood='soft'}catch(e){}`

export const useMood = () => {
  const mood = useState<TMood>('mood', () => 'dark')

  const setMood = (next: TMood) => {
    mood.value = next
    if (next === 'soft') document.documentElement.dataset.mood = 'soft'
    else delete document.documentElement.dataset.mood
    try {
      localStorage.setItem(MOOD_STORAGE_KEY, next)
    } catch {
      // Storage can be blocked: the mood still switches for this visit
    }
  }

  const readMood = () => {
    mood.value = document.documentElement.dataset.mood === 'soft' ? 'soft' : 'dark'
  }

  return { mood, setMood, readMood }
}
