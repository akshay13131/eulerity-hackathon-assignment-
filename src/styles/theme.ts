import type { DefaultTheme } from 'styled-components'

export const theme: DefaultTheme = {
  colors: {
    background: '#f5efe6',
    panel: 'rgba(255, 252, 248, 0.82)',
    panelStrong: '#fffaf3',
    text: '#211c1a',
    muted: '#5f5a57',
    line: 'rgba(17, 17, 17, 0.12)',
    primary: '#2563eb',
    primaryDeep: '#1d4ed8',
    primarySoft: 'rgba(37, 99, 235, 0.14)',
    accent: '#211c1a',
    accentDeep: '#211c1a',
    accentSoft: 'rgba(17, 17, 17, 0.08)',
    success: '#247a57',
    shadow: '0 24px 60px rgba(66, 34, 18, 0.16)',
  },
  breakpoints: {
    tablet: '700px',
    desktop: '1100px',
  },
}
