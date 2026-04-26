import { useState, useEffect, useRef } from 'react'

interface PreloaderState {
  images: HTMLImageElement[]
  progress: number  // 0-1
  ready: boolean
}

/**
 * Loads an image sequence into memory.
 * @param basePath - e.g. '/sequence-1/ezgif-frame-'
 * @param count    - total frame count
 * @param padLength - zero-padding digits (e.g. 3 = "001")
 * @param ext      - file extension (default 'png')
 */
export function useImagePreloader(
  basePath: string,
  count: number,
  padLength = 3,
  ext = 'png'
): PreloaderState {
  const [state, setState] = useState<PreloaderState>({
    images: [],
    progress: 0,
    ready: false,
  })
  const cacheRef = useRef<Map<string, HTMLImageElement>>(new Map())

  useEffect(() => {
    if (count === 0) return
    let loaded = 0
    const images: HTMLImageElement[] = new Array(count)

    for (let i = 0; i < count; i++) {
      const frameNumber = String(i + 1).padStart(padLength, '0')
      const src = `${basePath}${frameNumber}.${ext}`

      // Check cache
      if (cacheRef.current.has(src)) {
        images[i] = cacheRef.current.get(src)!
        loaded++
        if (loaded === count) {
          setState({ images, progress: 1, ready: true })
        }
        continue
      }

      const img = new Image()
      img.src = src
      img.onload = () => {
        cacheRef.current.set(src, img)
        images[i] = img
        loaded++
        setState(prev => ({
          ...prev,
          images: [...images],
          progress: loaded / count,
          ready: loaded === count,
        }))
      }
      img.onerror = () => {
        // Graceful degradation: skip missing frames
        loaded++
        if (loaded === count) {
          setState({ images: images.filter(Boolean), progress: 1, ready: true })
        }
      }
    }
  }, [basePath, count, padLength, ext])

  return state
}
