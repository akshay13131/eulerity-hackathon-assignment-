import { ArrowRight, CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import styled from 'styled-components'

const Card = styled.section`
  display: grid;
  gap: 18px;
  padding: clamp(24px, 4vw, 36px);
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};
  text-align: left;
`

const IconBadge = styled.div`
  width: 46px;
  height: 46px;
  display: inline-grid;
  place-items: center;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primaryDeep};
`

const Title = styled.h2`
  margin: 0;
  font-family: 'Sora', sans-serif;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
`

const Message = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  max-width: 60ch;
`

const Action = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  border: 0;
  border-radius: 10px;
  padding: 12px 18px;
  background: ${({ theme }) => theme.colors.text};
  color: #fffdf9;
  cursor: pointer;
`

type StatusStateProps = {
  title: string
  message: string
  actionLabel?: string
  icon?: ReactNode
  onAction?: () => void
}

export function StatusState({ title, message, actionLabel, icon, onAction }: StatusStateProps) {
  return (
    <Card>
      <IconBadge>{icon ?? <CircleAlert size={22} />}</IconBadge>

      <div>
        <Title>{title}</Title>
        <Message>{message}</Message>
      </div>

      {actionLabel && onAction ? (
        <Action onClick={onAction}>
          {actionLabel}
          <ArrowRight size={16} />
        </Action>
      ) : null}
    </Card>
  )
}
