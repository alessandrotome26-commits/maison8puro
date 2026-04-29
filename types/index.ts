export type ProductLine = 'universale' | 'rigenerante' | 'idratante' | 'pomposity'
export type Lang = 'it' | 'en'

export interface Product {
  id: string
  slug: string
  name: string
  line: ProductLine
  subtitle: string
  description: string
  shortDescription: string
  size: string
  price: number
  keyIngredients: string[]
  inci: string
  usage: string
  benefits: string[]
  gradient: string
  accentColor: string
  image?: string
}

export interface Ingredient {
  id: string
  name: string
  latinName: string
  origin: string
  description: string
  benefits: string[]
  color: string
  products: string[]
}
