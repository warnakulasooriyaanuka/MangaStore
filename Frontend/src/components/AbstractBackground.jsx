import { Box } from '@mui/material'

export function AbstractBackground() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        bgcolor: '#0b0e14',
      }}
    />
  )
}
