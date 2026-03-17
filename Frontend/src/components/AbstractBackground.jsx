import { Box } from '@mui/material'

export function AbstractBackground() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        bgcolor: 'background.default',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(800px 400px at 20% 10%, rgba(255, 77, 210, 0.35), transparent 60%),' +
            'radial-gradient(700px 420px at 85% 25%, rgba(0, 240, 255, 0.28), transparent 60%),' +
            'radial-gradient(900px 500px at 55% 95%, rgba(255, 190, 11, 0.25), transparent 60%),' +
            'linear-gradient(160deg, #0b1020, #0b1730 40%, #0b1020)',
          filter: 'saturate(1.15)',
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          width: 520,
          height: 520,
          left: -140,
          top: 120,
          borderRadius: '38% 62% 68% 32% / 52% 40% 60% 48%',
          background: 'linear-gradient(135deg, rgba(255,77,210,0.55), rgba(0,240,255,0.35))',
          filter: 'blur(24px)',
          opacity: 0.7,
          transform: 'rotate(18deg)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 620,
          height: 620,
          right: -220,
          top: -180,
          borderRadius: '62% 38% 38% 62% / 48% 58% 42% 52%',
          background: 'linear-gradient(135deg, rgba(255,190,11,0.55), rgba(0,240,255,0.22))',
          filter: 'blur(28px)',
          opacity: 0.65,
          transform: 'rotate(-8deg)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 720,
          height: 720,
          left: '35%',
          bottom: -380,
          borderRadius: '50% 50% 44% 56% / 46% 58% 42% 54%',
          background: 'linear-gradient(135deg, rgba(124,92,255,0.55), rgba(255,77,210,0.25))',
          filter: 'blur(34px)',
          opacity: 0.55,
        }}
      />
    </Box>
  )
}

