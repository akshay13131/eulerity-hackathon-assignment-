import { keyframes, styled } from 'styled-components'

const shimmer = keyframes`
  0% {
    background-position: 100% 0;
  }

  100% {
    background-position: -100% 0;
  }
`

export const SkeletonBlock = styled.div<{
  $height?: string
  $radius?: string
  $width?: string
}>`
  width: ${({ $width = '100%' }) => $width};
  height: ${({ $height = '16px' }) => $height};
  border-radius: ${({ $radius = '10px' }) => $radius};
  background:
    linear-gradient(
      90deg,
      rgba(227, 218, 209, 0.56) 0%,
      rgba(247, 242, 236, 0.9) 50%,
      rgba(227, 218, 209, 0.56) 100%
    );
  background-size: 200% 100%;
  animation: ${shimmer} 1.25s linear infinite;
`
