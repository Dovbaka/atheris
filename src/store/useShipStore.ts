import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ShipState } from '@/types/ship.ts'

export const useShipStore = create<ShipState & { actions: any }>()(
  persist(
    (set) => ({
      name: 'Robert Ship',
      health: { current: 100, max: 100 },
      lumicore: { charged: 0, maxCharged: 3, uncharged: 0 },
      credits: 0,
      currentLocationId: 'vinderu',
      rooms: [],
      inventory: [],
      actions: {},
    }),
    { name: 'robert-ship-vault' },
  ),
)
