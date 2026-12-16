export type TMood = 'dark' | 'soft'

export type TWork = {
  id: 'ksuqkq' | 'mujoGift' | 'blueSun' | 'mujoTarot'
  brand: string
  front: string
  back: string
  aspectRatio: number
  mood: TMood
  desktop: { x: number; y: number }
  mobile: { x: number; y: number }
  rotation: number
}
