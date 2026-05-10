import { AlertTriangle, Inbox, SearchX } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import styled from 'styled-components'

import { GalleryToolbar } from '../components/GalleryToolbar'
import { Pagination } from '../components/Pagination'
import { GalleryPageSkeleton } from '../components/PageSkeletons'
import { PetCard } from '../components/PetCard'
import { SelectionSummary } from '../components/SelectionSummary'
import { StatusState } from '../components/StatusState'
import { usePetsCatalog } from '../context/PetsContext'
import { useSelection } from '../context/SelectionContext'
import type { Pet, SortOption } from '../types/pet'
import { formatBytes } from '../utils/format'
import { downloadPets } from '../utils/downloadPets'

const PAGE_SIZE = 8

const Stack = styled.div`
  display: grid;
  gap: 18px;
`

const ContentLayout = styled.div`
  display: grid;
  gap: 18px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 280px minmax(0, 1fr);
    align-items: stretch;
  }
`

const Sidebar = styled.aside`
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    min-height: 100%;
  }

  & > * {
    flex: 1;
  }
`

const MainColumn = styled.div`
  display: grid;
  gap: 18px;
`

const Grid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`

function sortPets(pets: Pet[], sortOption: SortOption) {
  const sortedPets = [...pets]

  sortedPets.sort((left, right) => {
    if (sortOption === 'name-asc') {
      return left.title.localeCompare(right.title)
    }

    if (sortOption === 'name-desc') {
      return right.title.localeCompare(left.title)
    }

    if (sortOption === 'date-oldest') {
      return new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime()
    }

    return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
  })

  return sortedPets
}

export function HomePage() {
  const { pets, status, errorMessage, reload } = usePetsCatalog()
  const { selectedIds, isSelected, toggleSelection, selectMany, clearSelection } = useSelection()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOption, setSortOption] = useState<SortOption>('date-newest')
  const [currentPage, setCurrentPage] = useState(1)
  const [isDownloading, setIsDownloading] = useState(false)
  const deferredSearch = useDeferredValue(searchTerm.trim().toLowerCase())

  const matchingPets = sortPets(
    pets.filter((pet) => {
      if (!deferredSearch) {
        return true
      }

      const haystack = `${pet.title} ${pet.description}`.toLowerCase()
      return haystack.includes(deferredSearch)
    }),
    sortOption,
  )

  const totalPages = Math.max(1, Math.ceil(matchingPets.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const visiblePets = matchingPets.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const selectedPets = pets.filter((pet) => selectedIds.includes(pet.id))
  const selectedSize = selectedPets.reduce((total, pet) => total + pet.fileSizeBytes, 0)
  const selectedMatchingCount = matchingPets.filter((pet) => selectedIds.includes(pet.id)).length
  const allMatchingSelected = matchingPets.length > 0 && selectedMatchingCount === matchingPets.length
  const partiallyMatchingSelected = selectedMatchingCount > 0 && !allMatchingSelected
  
  function handleSearchChange(value: string) {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  function handleSortChange(value: SortOption) {
    setSortOption(value)
    setCurrentPage(1)
  }

  function handlePageChange(page: number) {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages))
  }

  async function handleDownloadSelected() {
    if (selectedPets.length === 0) {
      return
    }

    setIsDownloading(true)

    try {
      await downloadPets(selectedPets)
    } finally {
      setIsDownloading(false)
    }
  }

  if (status === 'loading') {
    return <GalleryPageSkeleton />
  }

  if (status === 'error') {
    return (
      <StatusState
        title="The gallery hit a snag"
        message={errorMessage ?? 'Something went wrong while loading pets.'}
        actionLabel="Retry request"
        icon={<AlertTriangle size={22} />}
        onAction={() => void reload()}
      />
    )
  }

  if (status === 'empty') {
    return (
      <StatusState
        title="No pets are available yet"
        message="The request completed, but the pets API returned an empty array."
        actionLabel="Try again"
        icon={<Inbox size={22} />}
        onAction={reload}
      />
    )
  }

  return (
    <Stack>
      <ContentLayout>
        <Sidebar>
          <SelectionSummary
            count={selectedPets.length}
            sizeLabel={formatBytes(selectedSize)}
            onDownload={handleDownloadSelected}
            isDownloading={isDownloading}
            isDisabled={selectedPets.length === 0}
            compact
          />
        </Sidebar>

        <MainColumn>
          <GalleryToolbar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            sortOption={sortOption}
            onSortChange={handleSortChange}
            allSelected={allMatchingSelected}
            partiallySelected={partiallyMatchingSelected}
            onToggleSelectAll={(checked) => {
              if (checked) {
                selectMany(matchingPets.map((pet) => pet.id))
                return
              }

              clearSelection()
            }}
            totalResults={matchingPets.length}
          />

          {matchingPets.length === 0 ? (
            <StatusState
              title="No pets match this search"
              message="Try a different name, remove a few filters, or clear the search box to bring the gallery back."
              icon={<SearchX size={22} />}
            />
          ) : (
            <>
              <Grid>
                {visiblePets.map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    isSelected={isSelected(pet.id)}
                    onToggleSelection={() => toggleSelection(pet.id)}
                  />
                ))}
              </Grid>

              <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </MainColumn>
      </ContentLayout>
    </Stack>
  )
}
