import { DatabaseZap, MonitorSmartphone, ShieldCheck, Sparkles } from 'lucide-react'
import styled from 'styled-components'

const Stack = styled.div`
  display: grid;
  gap: 22px;
`

const Hero = styled.section`
  display: grid;
  gap: 18px;
  padding: clamp(24px, 4vw, 36px);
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
  font-family: 'Fraunces', serif;
  font-size: clamp(2.2rem, 4vw, 3.8rem);
`

const Copy = styled.p`
  margin: 0;
  max-width: 66ch;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.75;
`

const Grid = styled.section`
  display: grid;
  gap: 18px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`

const Card = styled.article`
  padding: 22px;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.panel};
  border: 1px solid ${({ theme }) => theme.colors.line};
`

const CardTitle = styled.h2`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 12px;
  font-family: 'Fraunces', serif;
`

const CardCopy = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.7;
`

export function AboutPage() {
  return (
    <Stack>
      <Hero>
        <Title>
          <Sparkles size={28} />
          About this build
        </Title>
        <Copy>
          This front-end is designed as a polished pet gallery experience: data is loaded with a
          dedicated custom hook from the live Eulerity pets endpoint, selection is shared globally
          through context, and the routes keep the browsing flow intact as users move between
          overview and detail screens.
        </Copy>
      </Hero>

      <Grid>
        <Card>
          <CardTitle>
            <DatabaseZap size={18} />
            Data handling
          </CardTitle>
          <CardCopy>
            The app fetches `https://eulerity-hackathon.appspot.com/pets` with `fetch`,
            normalizes the API response shape, and renders clear loading, error, and empty states.
          </CardCopy>
        </Card>

        <Card>
          <CardTitle>
            <ShieldCheck size={18} />
            Selection persistence
          </CardTitle>
          <CardCopy>
            Selected pet ids are stored in context and mirrored to `sessionStorage`, so route
            changes never wipe the selection.
          </CardCopy>
        </Card>

        <Card>
          <CardTitle>
            <MonitorSmartphone size={18} />
            Responsive gallery
          </CardTitle>
          <CardCopy>
            The card grid adapts to 1, 2, and 4 columns across mobile, tablet, and desktop
            breakpoints while keeping pagination and controls easy to scan.
          </CardCopy>
        </Card>
      </Grid>
    </Stack>
  )
}
