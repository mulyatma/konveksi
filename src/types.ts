export interface Product {
  id: string
  name: string
  category: string
  price: number
  description: string
  emoji: string
  image?: string
}

export interface CartItem extends Product {
  quantity: number
}