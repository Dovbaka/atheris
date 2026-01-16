export type ItemCategory = 'weapon' | 'armor' | 'drugs' | 'grenade' | 'ammo' | 'other'

export interface ShipRoom {
  id: string
  name: string
  level: number
  size: number
  energyConsumption: number
  cost: number
  effect: string
}

export interface ShipItem {
  id: string
  name: string
  tl: number
  cost: number
  count: number
  possession?: string
  category: ItemCategory
  quality: number
}

export interface ShipState {
  // Core Stats
  name: string
  health: { current: number; max: number }
  lumicore: {
    charged: number
    maxCharged: number
    uncharged: number
  }
  credits: number
  currentLocationId: string

  // Complex Structures
  rooms: ShipRoom[]
  inventory: ShipItem[]
}