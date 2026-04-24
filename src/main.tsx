import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider, createTheme } from '@mantine/core'
import '@mantine/core/styles.css'
import './index.css'
import App from './App.tsx'

const theme = createTheme({
  primaryColor: 'grandslam',
  primaryShade: 5,
  defaultRadius: 'md',
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  headings: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: '800',
  },
  colors: {
    grandslam: [
      '#f4fae4',
      '#e6f2c5',
      '#d1e69a',
      '#bbd96a',
      '#a6cd4f',
      '#84c23f',
      '#6ba230',
      '#528125',
      '#3a611b',
      '#24400f',
    ],
    brick: [
      '#fdeaea',
      '#fbd2d2',
      '#f7a7a7',
      '#f17878',
      '#ec5050',
      '#e63946',
      '#cc2b36',
      '#a1212a',
      '#77181e',
      '#4e0f13',
    ],
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme} forceColorScheme="light">
      <App />
    </MantineProvider>
  </StrictMode>,
)
