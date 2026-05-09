import type { DefaultTheme } from 'styled-components'

export const theme: DefaultTheme = {
  colors: {
    background: '#f5efe6',
    panel: 'rgba(255, 252, 248, 0.82)',
    panelStrong: '#fffaf3',
    text: '#211c1a',
    muted: '#66574e',
    line: 'rgba(68, 42, 30, 0.12)',
    primary: '#2563eb',
    primaryDeep: '#1d4ed8',
    primarySoft: 'rgba(37, 99, 235, 0.14)',
    accent: '#bf5c36',
    accentDeep: '#8c3419',
    accentSoft: 'rgba(191, 92, 54, 0.14)',
    success: '#247a57',
    shadow: '0 24px 60px rgba(66, 34, 18, 0.16)',
  },
  breakpoints: {
    tablet: '700px',
    desktop: '1100px',
  },
}
