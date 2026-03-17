import {
  Box,
  Card,
  CardContent,
  Container,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'

export function SettingsPage({ mode, onChangeMode }) {
  const [settings, setSettings] = useState({
    currency: 'USD',
    compactCards: false,
  })

  function update(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
      setSettings((s) => ({ ...s, [field]: value }))
    }
  }

  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
            Settings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Personalize the UI (local-only for now).
          </Typography>
        </Box>

        <Card
          variant="outlined"
          sx={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
            backdropFilter: 'blur(10px)',
          }}
        >
          <CardContent>
            <Stack spacing={2}>
              <FormControlLabel
                control={<Switch checked={mode === 'dark'} onChange={() => onChangeMode(mode === 'dark' ? 'light' : 'dark')} />}
                label="Dark mode"
              />
              <TextField label="Currency (display)" value={settings.currency} onChange={update('currency')} />
              <FormControlLabel
                control={<Switch checked={settings.compactCards} onChange={update('compactCards')} />}
                label="Compact cards"
              />
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  )
}

