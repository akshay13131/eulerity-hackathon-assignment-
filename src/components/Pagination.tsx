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
  gap: 5px;
  align-items: center;
  justify-content: flex-end;
`

const Button = styled.button<{ $active?: boolean }>`
  width: 36px;
  height: 36px;
  min-width: 36px;
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.accentDeep : theme.colors.line)};
  border-radius: 8px;
  padding: 0;
  background: ${({ theme, $active }) =>
    $active ? theme.colors.accentDeep : theme.colors.panelStrong};
  color: ${({ $active }) => ($active ? '#fffdf9' : 'inherit')};
  font-size: 0.95rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <Wrap aria-label="Pet gallery pagination">
      <Button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronLeft size={15} />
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
        <ChevronRight size={15} />
      </Button>
    </Wrap>
  )
}
