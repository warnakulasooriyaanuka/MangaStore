import { Box } from '@mui/material'

export function BrandMark() {
  return (
    <Box
      aria-hidden
      sx={{
        width: 28,
        height: 28,
        borderRadius: 2,
        background: 'linear-gradient(135deg, #ff4dd2, #00f0ff)',
        boxShadow: '0 10px 24px rgba(0, 240, 255, 0.18)',
        position: 'relative',
        overflow: 'hidden',
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: -20,
          background:
            'radial-gradient(circle at 30% 35%, rgba(255,255,255,0.9), transparent 35%), radial-gradient(circle at 70% 65%, rgba(255,255,255,0.45), transparent 45%)',
          opacity: 0.7,
        },
      }}
    />
  )
}

