/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'

type SelectionContextValue = {
  selectedIds: string[]
  selectedCount: number
  isSelected: (id: string) => boolean
  toggleSelection: (id: string) => void
  selectMany: (ids: string[]) => void
  clearSelection: () => void
}

const STORAGE_KEY = 'pet-gallery-selection'
const SelectionContext = createContext<SelectionContextValue | null>(null)

function getInitialSelection() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const savedValue = window.sessionStorage.getItem(STORAGE_KEY)

    if (!savedValue) {
      return []
    }

    const parsedValue: unknown = JSON.parse(savedValue)

    return Array.isArray(parsedValue)
      ? parsedValue.filter((entry): entry is string => typeof entry === 'string')
      : []
  } catch {
    return []
  }
}

export function SelectionProvider({ children }: PropsWithChildren) {
  const [selectedIds, setSelectedIds] = useState<string[]>(getInitialSelection)

  useEffect(() => {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds))
  }, [selectedIds])

  function isSelected(id: string) {
    return selectedIds.includes(id)
  }

  function toggleSelection(id: string) {
    setSelectedIds((currentValue) =>
      currentValue.includes(id)
        ? currentValue.filter((currentId) => currentId !== id)
        : [...currentValue, id],
    )
  }

  function selectMany(ids: string[]) {
    setSelectedIds((currentValue) => Array.from(new Set([...currentValue, ...ids])))
  }

  function clearSelection() {
    setSelectedIds([])
  }

  return (
    <SelectionContext.Provider
      value={{
        selectedIds,
        selectedCount: selectedIds.length,
        isSelected,
        toggleSelection,
        selectMany,
        clearSelection,
      }}
    >
      {children}
    </SelectionContext.Provider>
  )
}

export function useSelection() {
  const context = useContext(SelectionContext)

  if (!context) {
    throw new Error('useSelection must be used inside SelectionProvider.')
  }

  return context
}
