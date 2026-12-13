import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Box,
  InputAdornment,
  FormControl,
  InputLabel,
} from '@mui/material'
import { useMemo, useState } from 'react'
import TitleIcon from '@mui/icons-material/Title'
import CategoryIcon from '@mui/icons-material/Category'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import ImageIcon from '@mui/icons-material/Image'

const empty = { title: '', genre: '', price: '', cover: '', type: 'Manga' }

export function MangaDialog({ open, mode, initialValue, onClose, onSubmit }) {
  const initial = useMemo(() => {
    if (mode === 'edit' && initialValue) {
      return {
        title: initialValue.title ?? '',
        genre: initialValue.genre ?? '',
        price: String(initialValue.price ?? ''),
        cover: initialValue.cover ?? '',
        type: initialValue.type ?? 'Manga',
      }
    }
    return empty
  }, [mode, initialValue])

  const [value, setValue] = useState(() => initial)

  const dialogTitle = useMemo(() => (mode === 'edit' ? 'Edit Title Details' : 'Add Manga / Manhwa to Store'), [mode])
  const dialogSubtitle = useMemo(
    () => (mode === 'edit' ? 'Update the metadata for this title' : 'Enter volume metadata to add to the digital storefront'),
    [mode],
  )

  const canSubmit =
    value.title.trim() &&
    value.genre.trim() &&
    value.cover.trim() &&
    value.price !== '' &&
    !Number.isNaN(Number(value.price)) &&
    Number(value.price) >= 0

  function update(field) {
    return (e) => setValue((v) => ({ ...v, [field]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return
    await onSubmit({
      title: value.title.trim(),
      genre: value.genre.trim(),
      price: Number(value.price),
      cover: value.cover.trim(),
      type: value.type || 'Manga',
    })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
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
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography sx={{ fontWeight: 800, fontSize: 18, color: '#ffffff' }}>{dialogTitle}</Typography>
          <Typography variant="body2" sx={{ color: '#9ca3af', mt: 0.5 }}>
            {dialogSubtitle}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1.5 }}>
            {/* Real Artwork Live Preview */}
            {value.cover && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 1.5,
                  borderRadius: 1,
                  bgcolor: '#0e121a',
                  border: '1px solid #202738',
                }}
              >
                <Box
                  component="img"
                  src={value.cover}
                  alt="Preview"
                  sx={{
                    width: 56,
                    height: 80,
                    objectFit: 'cover',
                    borderRadius: 0.5,
                    bgcolor: '#000000',
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <Box>
                  <Typography variant="caption" sx={{ color: value.type === 'Manhwa' ? '#10b981' : '#1a9fff', fontWeight: 800, display: 'block' }}>
                    {value.type ? value.type.toUpperCase() : 'MANGA'} ARTWORK PREVIEW
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#ffffff', fontWeight: 600 }}>
                    {value.title || 'Untitled'}
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Type Selector (Manga vs Manhwa) */}
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: '#9ca3af' }}>Format Type</InputLabel>
              <Select
                value={value.type || 'Manga'}
                label="Format Type"
                onChange={update('type')}
                sx={{
                  bgcolor: '#0e121a',
                  color: '#ffffff',
                  border: '1px solid #232a3b',
                  '& .MuiSelect-icon': { color: '#9ca3af' },
                  '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                }}
              >
                <MenuItem value="Manga">Manga (Japanese Volume)</MenuItem>
                <MenuItem value="Manhwa">Manhwa (Korean Webtoon)</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Title"
              value={value.title}
              onChange={update('title')}
              required
              autoFocus
              fullWidth
              slotProps={{
                htmlInput: { maxLength: 200 },
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                  startAdornment: (
                    <InputAdornment position="start">
                      <TitleIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Genre & Categories"
              value={value.genre}
              onChange={update('genre')}
              required
              fullWidth
              placeholder="e.g. Action Fantasy, Dark Fantasy, Shonen"
              slotProps={{
                htmlInput: { maxLength: 100 },
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                  startAdornment: (
                    <InputAdornment position="start">
                      <CategoryIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Price (USD)"
              value={value.price}
              onChange={update('price')}
              required
              type="number"
              fullWidth
              placeholder="9.99"
              slotProps={{
                htmlInput: { min: 0, step: '0.01' },
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Cover Artwork URL (HD direct link)"
              value={value.cover}
              onChange={update('cover')}
              required
              fullWidth
              placeholder="https://..."
              slotProps={{
                htmlInput: { maxLength: 500 },
                input: {
                  sx: { bgcolor: '#0e121a', color: '#ffffff' },
                  startAdornment: (
                    <InputAdornment position="start">
                      <ImageIcon sx={{ fontSize: 18, color: '#6b7280' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Stack>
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
            type="submit"
            variant="contained"
            disabled={!canSubmit}
            sx={{
              bgcolor: '#1a9fff',
              color: '#ffffff',
              fontWeight: 700,
              '&:hover': { bgcolor: '#1583d4' },
              '&.Mui-disabled': { bgcolor: '#1c2436', color: '#4b5563' },
            }}
          >
            {mode === 'edit' ? 'Save Changes' : 'Add to Catalog'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
