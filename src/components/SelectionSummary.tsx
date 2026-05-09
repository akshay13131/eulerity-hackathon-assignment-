import { Download, FolderHeart } from 'lucide-react'
import styled from 'styled-components'

type SelectionSummaryProps = {
  count: number
  sizeLabel: string
  onDownload: () => Promise<void>
  isDownloading: boolean
  isDisabled: boolean
}

const Panel = styled.section`
  display: grid;
  gap: 16px;
  padding: 22px;
  background:
    linear-gradient(135deg, rgba(255, 250, 243, 0.92), rgba(255, 239, 229, 0.9)),
    ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
`

const Label = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 4px;
  color: ${({ theme }) => theme.colors.accentDeep};
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`

const Value = styled.div`
  font-family: 'Fraunces', serif;
  font-size: clamp(1.6rem, 3vw, 2.5rem);
`

const Supporting = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.colors.muted};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

const ActionButton = styled.button<{ $secondary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 10px;
  padding: 13px 18px;
  cursor: pointer;
  color: ${({ $secondary }) => ($secondary ? 'inherit' : '#fffdf9')};
  background: ${({ theme, $secondary }) =>
    $secondary ? theme.colors.accentSoft : theme.colors.primary};
  opacity: ${({ disabled }) => (disabled ? 0.55 : 1)};
`

export function SelectionSummary({
  count,
  sizeLabel,
  onDownload,
  isDownloading,
  isDisabled,
}: SelectionSummaryProps) {
  return (
    <Panel>
      <div>
        <Label>
          <FolderHeart size={16} />
          Selection Summary
        </Label>
        <Value>{count} pets ready for download</Value>
        <Supporting>Estimated total size: {sizeLabel}</Supporting>
      </div>

      <Actions>
        <ActionButton onClick={() => void onDownload()} disabled={isDisabled || isDownloading}>
          <Download size={16} />
          {isDownloading ? 'Preparing downloads...' : 'Download selected'}
        </ActionButton>
      </Actions>
    </Panel>
  )
}
