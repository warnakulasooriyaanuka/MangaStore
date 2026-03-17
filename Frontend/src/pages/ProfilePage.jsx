import { Avatar, Box, Button, Card, CardContent, Container, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'

export function ProfilePage() {
  const [profile, setProfile] = useState({
    displayName: 'Warna',
    email: 'warna@example.com',
    bio: 'Collector of chaotic-good stories and glossy covers.',
  })

  function update(field) {
    return (e) => setProfile((p) => ({ ...p, [field]: e.target.value }))
  }

  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={2.5}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
            Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Customize your vibe. (No backend auth yet — UI only for now.)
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
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} alignItems={{ sm: 'center' }}>
              <Avatar
                sx={{
                  width: 72,
                  height: 72,
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #ff4dd2, #00f0ff)',
                }}
              >
                {profile.displayName.slice(0, 1).toUpperCase()}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>
                  {profile.displayName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {profile.bio}
                </Typography>
              </Box>
              <Button variant="contained" disabled>
                Save
              </Button>
            </Stack>

            <Stack spacing={2} sx={{ mt: 3 }}>
              <TextField label="Display name" value={profile.displayName} onChange={update('displayName')} />
              <TextField label="Email" value={profile.email} onChange={update('email')} />
              <TextField label="Bio" value={profile.bio} onChange={update('bio')} multiline minRows={3} />
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  )
}

