export interface NavLink {
  label: string
  href: string
}

export interface Spec {
  label: string
  value: string
  sub: string
}

export interface Experience {
  number: string
  title: string
  body: string
}

export interface PreloaderState {
  images: HTMLImageElement[]
  progress: number
  ready: boolean
}
