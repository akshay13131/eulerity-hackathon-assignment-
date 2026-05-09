import { Eye } from 'lucide-react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import type { Pet } from '../types/pet'

type PetCardProps = {
  pet: Pet
  isSelected: boolean
  onToggleSelection: () => void
}

// https://dribbble.com/shots/19687689-Assets

const Card = styled.article`
  position: relative;

  &:hover .pet-card-actions,
  &:focus-within .pet-card-actions {
    opacity: 1;
    transform: translateY(0);
  }
`

const ImageWrap = styled(Link)<{ $selected: boolean }>`
  display: block;
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  border: ${({ $selected }) => ($selected ? '3px' : '1px')} solid
    ${({ theme, $selected }) => ($selected ? theme.colors.primary : theme.colors.line)};

  &:hover img,
  &:focus-visible img {
    transform: scale(1.035);
  }
`

const Preview = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transform: scale(1);
  transition: transform 220ms ease;
`

const TitleShade = styled.div`
  position: absolute;
  inset: auto 0 0 0;
  height: 40%;
  background: linear-gradient(180deg, transparent 0%, rgba(20, 15, 12, 0.82) 100%);
  pointer-events: none;
`

const Title = styled.h3`
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 12px;
  margin: 0;
  z-index: 1;
  color: #fffdf9;
  font-family: 'Sora', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.05;
`

const HoverActions = styled.div<{ $selected: boolean }>`
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: ${({ $selected }) => ($selected ? 1 : 0)};
  transform: translateY(${({ $selected }) => ($selected ? '0' : '-4px')});
  transition:
    opacity 160ms ease,
    transform 160ms ease;
  z-index: 2;

  @media (hover: none) {
    opacity: 1;
    transform: translateY(0);
  }
`

const HiddenCheckbox = styled.input`
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: ${({ theme }) => theme.colors.primary};
`

const SelectControl = styled.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid rgba(130, 130, 130, 0.28);
  background: rgba(244, 244, 244, 0.96);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  backdrop-filter: blur(10px);
`

const DetailLink = styled(Link)`
  width: 36px;
  height: 36px;
  display: inline-grid;
  place-items: center;
  border-radius: 8px;
  border: 1px solid rgba(130, 130, 130, 0.28);
  background: rgba(244, 244, 244, 0.96);
  color: #3d342f;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
`

export function PetCard({ pet, isSelected, onToggleSelection }: PetCardProps) {
  return (
    <Card>
      <ImageWrap
        to={`/pets/${pet.id}`}
        $selected={isSelected}
        aria-label={`Open details for ${pet.title}`}
      >
        <Preview src={pet.imageUrl} alt={pet.title} />
        <TitleShade />
        <Title>{pet.title}</Title>
      </ImageWrap>

      <HoverActions className="pet-card-actions" $selected={isSelected}>
        <SelectControl onClick={(event) => event.stopPropagation()}>
          <HiddenCheckbox
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelection}
            aria-label={`Select ${pet.title} for download`}
          />
        </SelectControl>

        <DetailLink
          to={`/pets/${pet.id}`}
          aria-label={`View details for ${pet.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <Eye size={15} />
        </DetailLink>
      </HoverActions>
    </Card>
  )
}
