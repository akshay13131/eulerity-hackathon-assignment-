import { Download, FolderHeart } from 'lucide-react'
import styled from 'styled-components'

type SelectionSummaryProps = {
  count: number
  sizeLabel: string
  onDownload: () => Promise<void>
  isDownloading: boolean
  isDisabled: boolean
  compact?: boolean
}

const Panel = styled.section<{ $compact?: boolean }>`
  display: grid;
  gap: 16px;
  padding: 22px;
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: ${({ $compact }) => ($compact ? '1fr' : '1fr auto')};
    align-items: ${({ $compact }) => ($compact ? 'start' : 'center')};
    align-content: ${({ $compact }) => ($compact ? 'space-between' : 'normal')};
    height: ${({ $compact }) => ($compact ? '100%' : 'auto')};
    min-height: ${({ $compact }) => ($compact ? '100%' : 'auto')};
    grid-template-rows: ${({ $compact }) => ($compact ? 'auto 1fr auto' : 'none')};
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
  line-height: 1.2;
  text-transform: uppercase;
`

const Value = styled.div`
  font-family: 'Sora', sans-serif;
  font-size: clamp(1.7rem, 2.2vw, 2.3rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.045em;
  text-wrap: balance;
`

const Supporting = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.98rem;
  line-height: 1.55;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-end;
  margin-top: auto;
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
  compact = false,
}: SelectionSummaryProps) {
  return (
    <Panel $compact={compact}>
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
          {isDownloading ? 'Preparing downloads...' : 'Download'}
        </ActionButton>
      </Actions>
    </Panel>
  )
}
