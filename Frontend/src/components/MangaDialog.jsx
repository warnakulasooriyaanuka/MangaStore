import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material'
import { useMemo, useState } from 'react'

const empty = { title: '', genre: '', price: '', cover: '' }

export function MangaDialog({ open, mode, initialValue, onClose, onSubmit }) {
  const initial = useMemo(() => {
    if (mode === 'edit' && initialValue) {
      return {
        title: initialValue.title ?? '',
        genre: initialValue.genre ?? '',
        price: String(initialValue.price ?? ''),
        cover: initialValue.cover ?? '',
      }
    }
    return empty
  }, [mode, initialValue])

  const [value, setValue] = useState(() => initial)

  const title = useMemo(() => (mode === 'edit' ? 'Edit manga' : 'Add manga'), [mode])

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
    })
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              value={value.title}
              onChange={update('title')}
              required
              inputProps={{ maxLength: 200 }}
              autoFocus
            />
            <TextField
              label="Genre"
              value={value.genre}
              onChange={update('genre')}
              required
              inputProps={{ maxLength: 100 }}
            />
            <TextField
              label="Price"
              value={value.price}
              onChange={update('price')}
              required
              type="number"
              inputProps={{ min: 0, step: '0.01' }}
            />
            <TextField
              label="Cover URL"
              value={value.cover}
              onChange={update('cover')}
              required
              inputProps={{ maxLength: 500 }}
              placeholder="https://..."
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!canSubmit}>
            {mode === 'edit' ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

