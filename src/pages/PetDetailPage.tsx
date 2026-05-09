import {
  ArrowLeft,
  CalendarDays,
  CheckSquare,
  ExternalLink as ExternalLinkIcon,
  FolderOpen,
  Globe,
  HardDrive,
  ImageUp,
  LoaderCircle,
  TriangleAlert,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'

import { StatusState } from '../components/StatusState'
import { usePetsCatalog } from '../context/PetsContext'
import { useSelection } from '../context/SelectionContext'
import { formatBytes, formatDate } from '../utils/format'

const Stack = styled.div`
  display: grid;
  gap: 22px;
`

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  color: ${({ theme }) => theme.colors.accentDeep};
  font-weight: 700;
`

const Card = styled.section`
  display: grid;
  gap: 24px;
  padding: clamp(22px, 4vw, 34px);
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
    align-items: start;
  }
`

const HeroImage = styled.img`
  width: 100%;
  border-radius: 10px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: rgba(255, 255, 255, 0.6);
`

const Eyebrow = styled.span`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentDeep};
`

const Title = styled.h1`
  margin: 10px 0 12px;
  font-family: 'Fraunces', serif;
  font-size: clamp(2.2rem, 5vw, 4rem);
  line-height: 0.98;
`

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.75;
`

const MetaList = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
`

const MetaCard = styled.div`
  padding: 16px;
  border-radius: 10px;
  background: rgba(191, 92, 54, 0.08);
`

const MetaLabel = styled.dt`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 4px;
`

const MetaValue = styled.dd`
  margin: 0;
  font-weight: 700;
`

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
`

const Action = styled.button<{ $secondary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 10px;
  padding: 13px 18px;
  cursor: pointer;
  color: ${({ $secondary }) => ($secondary ? 'inherit' : '#fffdf9')};
  background: ${({ theme, $secondary }) =>
    $secondary ? theme.colors.accentSoft : theme.colors.text};
`

const SourceLink = styled.a`
  color: ${({ theme }) => theme.colors.accentDeep};
  font-weight: 700;
`

export function PetDetailPage() {
  const { id } = useParams()
  const { pets, status, errorMessage, reload } = usePetsCatalog()
  const { isSelected, toggleSelection } = useSelection()
  const pet = pets.find((entry) => entry.id === id)

  if (status === 'loading') {
    return (
      <StatusState
        title="Loading pet details"
        message="The gallery data is still on the way, so the detail view will appear in a moment."
        icon={<LoaderCircle size={22} />}
      />
    )
  }

  if (status === 'error') {
    return (
      <StatusState
        title="The detail view couldn't load"
        message={errorMessage ?? 'Something went wrong while loading pet details.'}
        actionLabel="Retry request"
        icon={<TriangleAlert size={22} />}
        onAction={() => void reload()}
      />
    )
  }

  if (!pet) {
    return (
      <StatusState
        title="That pet could not be found"
        message="The requested pet id does not exist in the current /pets response."
        icon={<ImageUp size={22} />}
      />
    )
  }

  return (
    <Stack>
      <BackLink to="/">
        <ArrowLeft size={16} />
        Back to gallery
      </BackLink>

      <Card>
        <HeroImage src={pet.imageUrl} alt={pet.title} />

        <div>
          <Eyebrow>{pet.sourceHost}</Eyebrow>
          <Title>{pet.title}</Title>
          <Description>{pet.description}</Description>

          <MetaList>
            <MetaCard>
              <MetaLabel>
                <CalendarDays size={16} />
                Added
              </MetaLabel>
              <MetaValue>{formatDate(pet.createdAt)}</MetaValue>
            </MetaCard>
            <MetaCard>
              <MetaLabel>
                <HardDrive size={16} />
                Estimated file size
              </MetaLabel>
              <MetaValue>{formatBytes(pet.fileSizeBytes)}</MetaValue>
            </MetaCard>
            <MetaCard>
              <MetaLabel>
                <Globe size={16} />
                Source host
              </MetaLabel>
              <MetaValue>{pet.sourceHost}</MetaValue>
            </MetaCard>
            <MetaCard>
              <MetaLabel>
                <ExternalLinkIcon size={16} />
                Source URL
              </MetaLabel>
              <MetaValue>
                <SourceLink href={pet.sourceUrl} target="_blank" rel="noreferrer">
                  Open image
                </SourceLink>
              </MetaValue>
            </MetaCard>
          </MetaList>

          <ActionRow>
            <Action onClick={() => toggleSelection(pet.id)}>
              <CheckSquare size={16} />
              {isSelected(pet.id) ? 'Remove from selection' : 'Add to selection'}
            </Action>
            <Action as={Link} $secondary to="/selection">
              <FolderOpen size={16} />
              Review selection
            </Action>
          </ActionRow>
        </div>
      </Card>
    </Stack>
  )
}
