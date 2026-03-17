import { Route, Routes } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { ThemeProvider, createTheme } from '@mui/material'

import { AbstractBackground } from './components/AbstractBackground'
import { AppShell } from './components/AppShell'
import { CatalogPage } from './pages/CatalogPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  const [mode, setMode] = useState('dark')

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#00F0FF' },
          secondary: { main: '#FF4DD2' },
          background:
            mode === 'dark'
              ? { default: '#0b1020', paper: 'rgba(255,255,255,0.06)' }
              : { default: '#f7f7ff', paper: 'rgba(255,255,255,0.85)' },
        },
        shape: { borderRadius: 16 },
        typography: {
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
        },
        components: {
          MuiButton: { styleOverrides: { root: { textTransform: 'none', borderRadius: 14, fontWeight: 850 } } },
          MuiCard: { styleOverrides: { root: { borderColor: mode === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)' } } },
          MuiChip: { styleOverrides: { root: { borderRadius: 999 } } },
        },
      }),
    [mode],
  )

  return (
    <ThemeProvider theme={theme}>
      <AbstractBackground />
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage mode={mode} onChangeMode={setMode} />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}
