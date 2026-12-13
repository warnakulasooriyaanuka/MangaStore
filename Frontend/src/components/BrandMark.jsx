import { Box } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'

export function BrandMark({ size = 32 }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        borderRadius: '6px',
        bgcolor: '#1a9fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        flexShrink: 0,
      }}
    >
      <MenuBookIcon sx={{ fontSize: size * 0.6 }} />
    </Box>
  )
}
