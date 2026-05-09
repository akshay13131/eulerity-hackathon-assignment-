import { ChevronLeft, ChevronRight } from 'lucide-react'
import styled from 'styled-components'

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const Wrap = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: flex-end;
`

const Button = styled.button<{ $active?: boolean }>`
  min-width: 40px;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.accentDeep : theme.colors.line)};
  border-radius: 8px;
  padding: 9px 12px;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.accentDeep : theme.colors.panelStrong};
  color: ${({ $active }) => ($active ? '#fffdf9' : 'inherit')};
  cursor: pointer;
`

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <Wrap aria-label="Pet gallery pagination">
      <Button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronLeft size={16} />
      </Button>

      {pageNumbers.map((pageNumber) => (
        <Button
          key={pageNumber}
          $active={pageNumber === currentPage}
          onClick={() => onPageChange(pageNumber)}
          aria-current={pageNumber === currentPage ? 'page' : undefined}
        >
          {pageNumber}
        </Button>
      ))}

      <Button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        <ChevronRight size={16} />
      </Button>
    </Wrap>
  )
}
