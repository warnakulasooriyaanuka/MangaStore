import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  Box,
} from '@mui/material'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'

export function ConfirmDialog({ open, title, description, confirmText = 'Confirm', onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            bgcolor: '#141824',
            border: '1px solid #232a3b',
            borderRadius: 1.5,
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1,
              bgcolor: '#261418',
              border: '1px solid #4d2228',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <WarningAmberIcon sx={{ color: '#ef4444', fontSize: 20 }} />
          </Box>
          <Typography sx={{ fontWeight: 800, fontSize: 17, color: '#ffffff' }}>{title}</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: '#9ca3af', lineHeight: 1.6 }}>
          {description}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1, borderTop: '1px solid #1e2433' }}>
        <Button
          onClick={onClose}
          sx={{
            color: '#9ca3af',
            fontWeight: 600,
            bgcolor: '#192030',
            '&:hover': { bgcolor: '#222b40', color: '#ffffff' },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            bgcolor: '#ef4444',
            color: '#ffffff',
            fontWeight: 700,
            '&:hover': { bgcolor: '#dc2626' },
          }}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
