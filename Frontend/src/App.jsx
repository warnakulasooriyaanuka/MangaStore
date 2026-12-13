import { Route, Routes } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { ThemeProvider, createTheme } from '@mui/material'

import { AbstractBackground } from './components/AbstractBackground'
import { AppShell } from './components/AppShell'
import { CatalogPage } from './pages/CatalogPage'
import { MangaDetailPage } from './pages/MangaDetailPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  const [mode, setMode] = useState('dark')

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#1a9fff', // Solid Steam Blue
            dark: '#1273bd',
            light: '#4cb3ff',
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#232a3b', // Solid Slate Gray
            dark: '#181d2a',
            light: '#323b52',
            contrastText: '#e5e7eb',
          },
          warning: { main: '#f59e0b', contrastText: '#ffffff' },
          success: { main: '#10b981', contrastText: '#ffffff' },
          error: { main: '#ef4444', contrastText: '#ffffff' },
          background:
            mode === 'dark'
              ? { default: '#0b0e14', paper: '#141824' }
              : { default: '#f3f4f6', paper: '#ffffff' },
          text:
            mode === 'dark'
              ? { primary: '#f3f4f6', secondary: '#9ca3af' }
              : { primary: '#111827', secondary: '#4b5563' },
          divider: mode === 'dark' ? '#232a3b' : '#e5e7eb',
        },
        shape: { borderRadius: 8 },
        typography: {
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          h3: { fontWeight: 800, letterSpacing: '-0.02em' },
          h4: { fontWeight: 800, letterSpacing: '-0.02em' },
          h5: { fontWeight: 700, letterSpacing: '-0.01em' },
          h6: { fontWeight: 700 },
          subtitle1: { fontWeight: 600 },
          button: { fontWeight: 700, textTransform: 'none' },
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 6,
                fontWeight: 700,
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: 'none',
                },
              },
              containedPrimary: {
                backgroundColor: '#1a9fff',
                '&:hover': {
                  backgroundColor: '#1583d4',
                },
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
                backgroundColor: '#141824',
                border: '1px solid #232a3b',
                borderRadius: 8,
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                borderRadius: 4,
                fontWeight: 600,
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                backgroundImage: 'none',
                backgroundColor: '#141824',
                borderRadius: 10,
                border: '1px solid #232a3b',
              },
            },
          },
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
          <Route path="/manga/:id" element={<MangaDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage mode={mode} onChangeMode={setMode} />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}
