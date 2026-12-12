export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  notes: string[]
  image: string
  accent: string
  price: string
}

export interface Principle {
  number: string
  title: string
  text: string
  icon: string
}

export interface GalleryImage {
  src: string
  alt: string
  label: string
}
