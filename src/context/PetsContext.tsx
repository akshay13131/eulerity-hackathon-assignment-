/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type PropsWithChildren } from 'react'

import { usePetsData } from '../hooks/usePetsData'

const PetsContext = createContext<ReturnType<typeof usePetsData> | null>(null)

export function PetsProvider({ children }: PropsWithChildren) {
  const petsData = usePetsData()

  return <PetsContext.Provider value={petsData}>{children}</PetsContext.Provider>
}

export function usePetsCatalog() {
  const context = useContext(PetsContext)

  if (!context) {
    throw new Error('usePetsCatalog must be used inside PetsProvider.')
  }

  return context
}
