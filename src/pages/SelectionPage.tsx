import { ArrowLeft, Images, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { SelectionPageSkeleton } from '../components/PageSkeletons'
import { PetCard } from '../components/PetCard'
import { SelectionSummary } from '../components/SelectionSummary'
import { StatusState } from '../components/StatusState'
import { usePetsCatalog } from '../context/PetsContext'
import { useSelection } from '../context/SelectionContext'
import { formatBytes } from '../utils/format'
import { downloadPets } from '../utils/downloadPets'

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

const Intro = styled.section`
  display: grid;
  gap: 12px;
  padding: clamp(24px, 4vw, 34px);
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};
`

const Title = styled.h1`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  font-family: 'Sora', sans-serif;
  font-size: clamp(2rem, 4vw, 3.4rem);
`

const Copy = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  max-width: 60ch;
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

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.accentDeep};
  font-weight: 700;
`

export function SelectionPage() {
  const { pets, status, errorMessage, reload } = usePetsCatalog()
  const { selectedIds, isSelected, toggleSelection } = useSelection()
  const [isDownloading, setIsDownloading] = useState(false)
  const selectedPets = pets.filter((pet) => selectedIds.includes(pet.id))
  const totalSize = selectedPets.reduce((total, pet) => total + pet.fileSizeBytes, 0)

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
    return <SelectionPageSkeleton />
  }

  if (status === 'error') {
    return (
      <StatusState
        title="Your selections are ready, but the pets failed to load"
        message={errorMessage ?? 'Something went wrong while loading selections.'}
        actionLabel="Retry request"
        icon={<TriangleAlert size={22} />}
        onAction={() => void reload()}
      />
    )
  }

  return (
    <Stack>
      <BackLink to="/">
        <ArrowLeft size={16} />
        Back to gallery
      </BackLink>

      <Intro>
        <Title>
          <Images size={28} />
          Selection Studio
        </Title>
        <Copy>
          This page keeps your chosen pets in one place so you can sanity-check the set before
          downloading it. The selection persists as you move between routes.
        </Copy>
      </Intro>

      <ContentLayout>
        <Sidebar>
          <SelectionSummary
            count={selectedPets.length}
            sizeLabel={formatBytes(totalSize)}
            onDownload={handleDownloadSelected}
            isDownloading={isDownloading}
            isDisabled={selectedPets.length === 0}
            compact
          />
        </Sidebar>

        <MainColumn>
          {selectedPets.length === 0 ? (
            <StatusState
              title="Nothing is selected yet"
              message="Choose a few pets from the gallery, then come back here to download them together."
              icon={<Images size={22} />}
            />
          ) : (
            <Grid>
              {selectedPets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  isSelected={isSelected(pet.id)}
                  onToggleSelection={() => toggleSelection(pet.id)}
                />
              ))}
            </Grid>
          )}
        </MainColumn>
      </ContentLayout>
    </Stack>
  )
}
