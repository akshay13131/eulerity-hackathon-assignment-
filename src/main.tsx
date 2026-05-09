import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import App from './App.tsx'
import { PetsProvider } from './context/PetsContext.tsx'
import { SelectionProvider } from './context/SelectionContext.tsx'
import './index.css'
import { GlobalStyles } from './styles/GlobalStyles.ts'
import { theme } from './styles/theme.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <PetsProvider>
          <SelectionProvider>
            <App />
          </SelectionProvider>
        </PetsProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
