import {
  Box,
  Card,
  Container,
  Divider,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import PaletteIcon from '@mui/icons-material/Palette'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'

export function SettingsPage({ mode, onChangeMode }) {
  const [settings, setSettings] = useState({
    currency: 'USD ($)',
    notifications: true,
  })

  function update(field) {
    return (e) => {
      const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
      setSettings((s) => ({ ...s, [field]: value }))
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff' }}>
            Store Settings
          </Typography>
          <Typography variant="body2" sx={{ color: '#9ca3af', mt: 0.5 }}>
            Manage store preferences and display options
          </Typography>
        </Box>

        {/* Display Settings */}
        <Card
          sx={{
            bgcolor: '#141824',
            border: '1px solid #232a3b',
            borderRadius: 1.5,
            p: 3,
          }}
        >
          <Typography sx={{ fontWeight: 800, color: '#ffffff', fontSize: 16, mb: 2 }}>
            Appearance & Preferences
          </Typography>

          <Stack spacing={2.5}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                  Dark Theme Mode
                </Typography>
                <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                  Matte dark solid store theme
                </Typography>
              </Box>
              <Switch
                checked={mode === 'dark'}
                onChange={() => onChangeMode(mode === 'dark' ? 'light' : 'dark')}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': { color: '#1a9fff' },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#1a9fff' },
                }}
              />
            </Stack>

            <Divider sx={{ borderColor: '#232a3b' }} />

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                  Store Notifications
                </Typography>
                <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                  Notify me of new chapter releases and discounts
                </Typography>
              </Box>
              <Switch
                checked={settings.notifications}
                onChange={update('notifications')}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': { color: '#1a9fff' },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#1a9fff' },
                }}
              />
            </Stack>

            <Divider sx={{ borderColor: '#232a3b' }} />

            <TextField
              label="Store Currency (Display)"
              value={settings.currency}
              onChange={update('currency')}
              fullWidth
              slotProps={{
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                },
              }}
            />
          </Stack>
        </Card>
      </Stack>
    </Container>
  )
}
