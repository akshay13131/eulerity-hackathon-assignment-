import { House, Images, Info, PawPrint } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import styled from 'styled-components'

import { useSelection } from '../context/SelectionContext'

const Frame = styled.div`
  width: min(1240px, calc(100% - 32px));
  margin: 0 auto;
  padding: 24px 0 48px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: min(1240px, calc(100% - 56px));
    padding-top: 28px;
  }
`

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 18px 22px;
  background: ${({ theme }) => theme.colors.panel};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 14px;
  box-shadow: ${({ theme }) => theme.colors.shadow};
  backdrop-filter: blur(16px);
`

const BrandBlock = styled.div`
  display: grid;
  gap: 6px;
`

const Eyebrow = styled.span`
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentDeep};
`

const Brand = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: 'Fraunces', serif;
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 700;
`

const BrandNote = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
`

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`

const NavItem = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 10px;
  color: ${({ theme }) => theme.colors.muted};
  transition:
    color 160ms ease,
    background 160ms ease,
    transform 160ms ease;

  &.active {
    color: ${({ theme }) => theme.colors.accentDeep};
    background: ${({ theme }) => theme.colors.accentSoft};
  }

  &:hover {
    transform: translateY(-1px);
  }
`

const SelectionPill = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px 10px 16px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.text};
  color: #fffdf9;
`

const CountBubble = styled.span`
  display: inline-grid;
  place-items: center;
  min-width: 30px;
  min-height: 30px;
  padding: 0 8px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  font-weight: 700;
`

const Main = styled.main`
  padding-top: 26px;
`

const BrandIcon = styled(PawPrint)`
  color: ${({ theme }) => theme.colors.primary};
`

export function Layout() {
  const { selectedCount } = useSelection()

  return (
    <Frame>
      <Header>
        <BrandBlock>
          <Eyebrow>Pet Storyboard</Eyebrow>
          <Brand to="/">
            <BrandIcon size={22} />
            Adoptable Moments
          </Brand>
          <BrandNote>Browse, compare, and collect the pets you want to download.</BrandNote>
        </BrandBlock>

        <Nav aria-label="Primary">
          <NavItem to="/" end>
            <House size={16} />
            Gallery
          </NavItem>
          <NavItem to="/about">
            <Info size={16} />
            About Me
          </NavItem>
          <SelectionPill to="/selection">
            <Images size={16} />
            Selection
            <CountBubble>{selectedCount}</CountBubble>
          </SelectionPill>
        </Nav>
      </Header>

      <Main>
        <Outlet />
      </Main>
    </Frame>
  )
}
