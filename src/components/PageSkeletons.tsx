import styled from 'styled-components'

import { SkeletonBlock } from './Skeleton'

const Stack = styled.div`
  display: grid;
  gap: 18px;
`

const SummaryShell = styled.section`
  display: grid;
  gap: 16px;
  padding: 22px;
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr auto;
    align-items: start;
    height: 100%;
    min-height: 100%;
    align-content: space-between;
  }
`

const GalleryContentShell = styled.div`
  display: grid;
  gap: 18px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 280px minmax(0, 1fr);
    align-items: stretch;
  }
`

const MainColumnShell = styled.div`
  display: grid;
  gap: 18px;
`

const ToolbarShell = styled.section`
  display: grid;
  gap: 16px;
  padding: 0;
`

const ResultRowShell = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

const ControlsRowShell = styled.div`
  display: grid;
  gap: 12px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    justify-content: space-between;
  }
`

const LeftControlsShell = styled.div`
  display: grid;
  gap: 12px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: minmax(340px, 520px) minmax(220px, 260px);
    align-items: center;
  }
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

const TileShell = styled.div`
  display: grid;
  gap: 10px;
`

const IntroShell = styled.section`
  display: grid;
  gap: 12px;
  padding: clamp(24px, 4vw, 34px);
  background: ${({ theme }) => theme.colors.panelStrong};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};
`

const DetailShell = styled.section`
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

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 14px;
`

const MetaCard = styled.div`
  display: grid;
  gap: 10px;
  padding: 16px;
  border-radius: 10px;
  background: rgba(17, 17, 17, 0.05);
`

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
`

const PaginationShell = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 5px;
`

const SummaryCopyShell = styled.div`
  display: grid;
  gap: 8px;
`

const TileImageShell = styled.div`
  aspect-ratio: 4 / 3;
`

function GalleryTileSkeleton() {
  return (
    <TileShell aria-hidden="true">
      <TileImageShell>
        <SkeletonBlock $height="100%" $radius="6px" />
      </TileImageShell>
    </TileShell>
  )
}

export function GalleryPageSkeleton() {
  return (
    <Stack aria-label="Loading gallery">
      <GalleryContentShell>
        <SummaryShell>
          <SummaryCopyShell>
            <SkeletonBlock $width="min(160px, 100%)" $height="14px" />
            <SkeletonBlock $width="100%" $height="34px" />
            <SkeletonBlock $width="min(150px, 78%)" $height="16px" />
          </SummaryCopyShell>

          <div />

          <SkeletonBlock $width="126px" $height="44px" />
        </SummaryShell>

        <MainColumnShell>
          <ToolbarShell>
            <ResultRowShell>
              <SkeletonBlock $width="116px" $height="34px" $radius="999px" />
            </ResultRowShell>

            <ControlsRowShell>
              <LeftControlsShell>
                <SkeletonBlock $height="52px" $radius="12px" />
                <SkeletonBlock $width="100%" $height="52px" $radius="12px" />
              </LeftControlsShell>

              <SkeletonBlock $width="112px" $height="52px" $radius="12px" />
            </ControlsRowShell>
          </ToolbarShell>

          <Grid>
            {Array.from({ length: 8 }, (_, index) => (
              <GalleryTileSkeleton key={index} />
            ))}
          </Grid>

          <PaginationShell aria-hidden="true">
            <SkeletonBlock $width="36px" $height="36px" $radius="8px" />
            <SkeletonBlock $width="36px" $height="36px" $radius="8px" />
            <SkeletonBlock $width="36px" $height="36px" $radius="8px" />
          </PaginationShell>
        </MainColumnShell>
      </GalleryContentShell>
    </Stack>
  )
}

export function SelectionPageSkeleton() {
  return (
    <Stack aria-label="Loading selection page">
      <SkeletonBlock $width="140px" $height="20px" />

      <IntroShell>
        <SkeletonBlock $width="240px" $height="40px" />
        <SkeletonBlock $width="100%" $height="16px" />
        <SkeletonBlock $width="72%" $height="16px" />
      </IntroShell>

      <GalleryContentShell>
        <SummaryShell>
          <SummaryCopyShell>
            <SkeletonBlock $width="min(160px, 100%)" $height="14px" />
            <SkeletonBlock $width="100%" $height="34px" />
            <SkeletonBlock $width="min(150px, 78%)" $height="16px" />
          </SummaryCopyShell>

          <div />

          <SkeletonBlock $width="126px" $height="44px" />
        </SummaryShell>

        <MainColumnShell>
          <Grid>
            {Array.from({ length: 4 }, (_, index) => (
              <GalleryTileSkeleton key={index} />
            ))}
          </Grid>
        </MainColumnShell>
      </GalleryContentShell>
    </Stack>
  )
}

export function PetDetailSkeleton() {
  return (
    <Stack aria-label="Loading pet details">
      <SkeletonBlock $width="140px" $height="20px" />

      <DetailShell>
        <SkeletonBlock $height="420px" />

        <div>
          <SkeletonBlock $width="120px" $height="14px" />
          <SkeletonBlock $width="240px" $height="52px" />
          <SkeletonBlock $width="100%" $height="16px" />
          <SkeletonBlock $width="88%" $height="16px" />

          <MetaGrid>
            {Array.from({ length: 4 }, (_, index) => (
              <MetaCard key={index}>
                <SkeletonBlock $width="120px" $height="14px" />
                <SkeletonBlock $width="70%" $height="18px" />
              </MetaCard>
            ))}
          </MetaGrid>

          <ActionRow>
            <SkeletonBlock $width="180px" $height="44px" />
          </ActionRow>
        </div>
      </DetailShell>
    </Stack>
  )
}
