import { ArrowDownWideNarrow, ChevronDown, Images, Search } from 'lucide-react'
import { useEffect, useRef } from 'react'
import styled from 'styled-components'

import type { SortOption } from '../types/pet'

type GalleryToolbarProps = {
  searchTerm: string
  onSearchChange: (value: string) => void
  sortOption: SortOption
  onSortChange: (value: SortOption) => void
  allSelected: boolean
  partiallySelected: boolean
  onToggleSelectAll: (checked: boolean) => void
  totalResults: number
}

const Toolbar = styled.section`
  display: grid;
  gap: 16px;
  padding: 0;
`

const ResultRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

const ResultCount = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  font-weight: 600;
`

const CountChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.62);
  border: 1px solid rgba(68, 42, 30, 0.08);
`

const SearchField = styled.label`
  display: grid;
  gap: 6px;
  color: ${({ theme }) => theme.colors.muted};
`

const SortField = styled.label`
  display: grid;
  gap: 6px;
  color: ${({ theme }) => theme.colors.muted};
`

const ControlsRow = styled.div`
  display: grid;
  gap: 12px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    justify-content: space-between;
  }
`

const LeftControls = styled.div`
  display: grid;
  gap: 12px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(340px, 520px) minmax(220px, 260px);
    align-items: center;
  }
`

const SearchWrap = styled.div`
  position: relative;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow:
      0 0 0 3px ${({ theme }) => theme.colors.primarySoft},
      inset 0 1px 0 rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.94);
  }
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
  border: 0;
  border-radius: 12px;
  padding: 14px 16px 14px 42px;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  outline: 0;

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }
`

const SelectWrap = styled.div`
  position: relative;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow:
      0 0 0 3px ${({ theme }) => theme.colors.primarySoft},
      inset 0 1px 0 rgba(255, 255, 255, 0.42);
    background: rgba(255, 255, 255, 0.94);
  }
`

const SortIcon = styled(ArrowDownWideNarrow)`
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.muted};
  pointer-events: none;
`

const DropdownIcon = styled(ChevronDown)`
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.muted};
  pointer-events: none;
`

const Select = styled.select`
  min-width: 220px;
  width: 100%;
  border: 0;
  border-radius: 12px;
  padding: 14px 42px 14px 42px;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  outline: 0;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
`

const SelectAllControl = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  width: fit-content;
  border-radius: 12px;
  padding: 12px 14px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background: rgba(255, 255, 255, 0.78);
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition:
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;

  &:hover {
    background: rgba(255, 255, 255, 0.92);
  }
`

const MasterCheckbox = styled.input`
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: ${({ theme }) => theme.colors.primary};
`

export function GalleryToolbar({
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange,
  allSelected,
  partiallySelected,
  onToggleSelectAll,
  totalResults,
}: GalleryToolbarProps) {
  const checkboxRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = partiallySelected
    }
  }, [partiallySelected])

  return (
    <Toolbar>
      <ResultRow>
        <ResultCount>
          <CountChip>
            <Images size={16} />
            {totalResults} results
          </CountChip>
        </ResultCount>
      </ResultRow>

      <ControlsRow>
        <LeftControls>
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

          <SortField>
            <SelectWrap>
              <SortIcon size={16} />
              <DropdownIcon size={16} />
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
          </SortField>
        </LeftControls>

        <SelectAllControl>
          <MasterCheckbox
            ref={checkboxRef}
            type="checkbox"
            checked={allSelected}
            onChange={(event) => onToggleSelectAll(event.target.checked)}
            aria-label="Select or clear all pets"
          />
          Select all
        </SelectAllControl>
      </ControlsRow>
    </Toolbar>
  )
}
