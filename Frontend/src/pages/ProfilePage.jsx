import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import PersonIcon from '@mui/icons-material/Person'
import SaveIcon from '@mui/icons-material/Save'

export function ProfilePage() {
  const [profile, setProfile] = useState({
    displayName: 'Warna',
    email: 'warna@mangastore.com',
    bio: 'Avid collector of dark fantasy and shonen digital manga volumes.',
  })

  function update(field) {
    return (e) => setProfile((p) => ({ ...p, [field]: e.target.value }))
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff' }}>
            User Account
          </Typography>
          <Typography variant="body2" sx={{ color: '#9ca3af', mt: 0.5 }}>
            Manage your MangaStore identity and reader profile
          </Typography>
        </Box>

        {/* Profile Card */}
        <Card
          sx={{
            bgcolor: '#141824',
            border: '1px solid #232a3b',
            borderRadius: 1.5,
            p: 3,
          }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ sm: 'center' }} sx={{ mb: 4 }}>
            <Avatar
              sx={{
                width: 72,
                height: 72,
                fontWeight: 900,
                fontSize: 28,
                bgcolor: '#1a9fff',
                color: '#ffffff',
                borderRadius: 1,
              }}
            >
              {profile.displayName.slice(0, 1).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#ffffff' }}>
                {profile.displayName}
              </Typography>
              <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                {profile.email}
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ borderColor: '#232a3b', mb: 3 }} />

          <Stack spacing={2.5}>
            <TextField
              label="Display Name"
              value={profile.displayName}
              onChange={update('displayName')}
              fullWidth
              slotProps={{
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                },
              }}
            />
            <TextField
              label="Email Address"
              value={profile.email}
              onChange={update('email')}
              fullWidth
              slotProps={{
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                },
              }}
            />
            <TextField
              label="Reader Bio"
              value={profile.bio}
              onChange={update('bio')}
              multiline
              minRows={3}
              fullWidth
              slotProps={{
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                },
              }}
            />
          </Stack>

          <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              sx={{
                bgcolor: '#1a9fff',
                color: '#ffffff',
                fontWeight: 700,
                px: 3,
                '&:hover': { bgcolor: '#1583d4' },
              }}
            >
              Save Profile
            </Button>
          </Stack>
        </Card>
      </Stack>
    </Container>
  )
}
