import { ArrowUpDown, CheckCheck, Eraser, Images, Search } from 'lucide-react'
import styled from 'styled-components'

import type { SortOption } from '../types/pet'

type GalleryToolbarProps = {
  searchTerm: string
  onSearchChange: (value: string) => void
  sortOption: SortOption
  onSortChange: (value: SortOption) => void
  onSelectAll: () => void
  onClearSelection: () => void
  totalResults: number
}

const Toolbar = styled.section`
  display: grid;
  gap: 16px;
  padding: 20px;
  background: ${({ theme }) => theme.colors.panel};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  backdrop-filter: blur(16px);

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1.6fr) repeat(4, auto);
    align-items: center;
  }
`

const SearchField = styled.label`
  display: grid;
  gap: 8px;
  color: ${({ theme }) => theme.colors.muted};
`

const FieldLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`

const SearchWrap = styled.div`
  position: relative;
`

const SearchIcon = styled(Search)`
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.muted};
`

const Input = styled.input`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 10px;
  padding: 14px 16px 14px 42px;
  background: rgba(255, 255, 255, 0.64);
`

const SelectWrap = styled.div`
  position: relative;
`

const SortIcon = styled(ArrowUpDown)`
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.muted};
  pointer-events: none;
`

const Select = styled.select`
  min-width: 220px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 10px;
  padding: 14px 16px 14px 42px;
  background: rgba(255, 255, 255, 0.8);
`

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 10px;
  padding: 14px 18px;
  background: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.accentDeep};
  cursor: pointer;
`

const ResultCount = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.muted};
`

export function GalleryToolbar({
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange,
  onSelectAll,
  onClearSelection,
  totalResults,
}: GalleryToolbarProps) {
  return (
    <Toolbar>
      <SearchField>
     
        <SearchWrap>
          <SearchIcon size={16} />
          <Input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Filter by title or description"
            aria-label="Search pets by title or description"
          />
        </SearchWrap>
      </SearchField>

      <SelectWrap>
        <SortIcon size={16} />
        <Select
          value={sortOption}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          aria-label="Sort pets"
        >
          <option value="name-asc">Sort by Name A-Z</option>
          <option value="name-desc">Sort by Name Z-A</option>
          <option value="date-newest">Sort by Date (Newest First)</option>
          <option value="date-oldest">Sort by Date (Oldest First)</option>
        </Select>
      </SelectWrap>

      <Button onClick={onSelectAll}>
        <CheckCheck size={16} />
        Select All
      </Button>
      <Button onClick={onClearSelection}>
        <Eraser size={16} />
        Clear Selection
      </Button>
      <ResultCount>
        <Images size={16} />
        {totalResults} results
      </ResultCount>
    </Toolbar>
  )
}
