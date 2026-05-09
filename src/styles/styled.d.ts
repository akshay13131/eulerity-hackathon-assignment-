import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      background: string
      panel: string
      panelStrong: string
      text: string
      muted: string
      line: string
      primary: string
      primaryDeep: string
      primarySoft: string
      accent: string
      accentDeep: string
      accentSoft: string
      success: string
      shadow: string
    }
    breakpoints: {
      tablet: string
      desktop: string
    }
  }
}
