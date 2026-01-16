import useSound from 'use-sound'
import { UnitInFloatRange } from '@/types/utility.ts'

const SFX_URLS = {
  HOVER: '/sounds/sci-fi-interface-hover.wav',
  ERROR: '/sounds/sci-fi-error.wav',
}

interface SfxOptions<T extends number> {
  volume?: UnitInFloatRange<T>
}

export function useSFX<T extends number>(options?: SfxOptions<T>) {
  const [playHover] = useSound(SFX_URLS.HOVER, options)
  const [playError] = useSound(SFX_URLS.ERROR, options)

  return { playHover, playError }
}
