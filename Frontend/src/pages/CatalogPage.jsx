import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'

import { createManga, deleteManga, listMangas, updateManga } from '../api/mangas'
import { MangaDialog } from '../components/MangaDialog'
import { ConfirmDialog } from '../components/ConfirmDialog'

function formatPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return String(value ?? '')
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export function CatalogPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [dialog, setDialog] = useState({ open: false, mode: 'add', initial: null })
  const [confirm, setConfirm] = useState({ open: false, item: null })

  const sorted = useMemo(() => [...items].sort((a, b) => (b.id ?? 0) - (a.id ?? 0)), [items])

  async function refresh() {
    setLoading(true)
    setError('')
    try {
      const data = await listMangas()
      setItems(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e?.message ?? 'Failed to load mangas')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  function openAdd() {
    setDialog({ open: true, mode: 'add', initial: null })
  }

  function openEdit(item) {
    setDialog({ open: true, mode: 'edit', initial: item })
  }

  function closeDialog() {
    setDialog({ open: false, mode: 'add', initial: null })
  }

  async function handleSubmit(payload) {
    try {
      if (dialog.mode === 'edit' && dialog.initial?.id != null) {
        await updateManga(dialog.initial.id, payload)
      } else {
        await createManga(payload)
      }
      closeDialog()
      await refresh()
    } catch (e) {
      setError(e?.response?.data?.detail ?? e?.message ?? 'Request failed')
    }
  }

  function confirmDelete(item) {
    setConfirm({ open: true, item })
  }

  async function handleDelete() {
    const item = confirm.item
    setConfirm({ open: false, item: null })
    if (!item?.id) return
    try {
      await deleteManga(item.id)
      await refresh()
    } catch (e) {
      setError(e?.response?.data?.detail ?? e?.message ?? 'Delete failed')
    }
  }

  return (
    <Container sx={{ py: 4 }}>
      <Stack spacing={2.5}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
              Manga Catalog
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add, edit, and curate your collection. Keep it bold.
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openAdd}>
            Add manga
          </Button>
        </Stack>

        {error ? <Alert severity="error">{error}</Alert> : null}

        {loading ? (
          <Stack direction="row" spacing={1} alignItems="center">
            <CircularProgress size={18} />
            <Typography variant="body2" color="text.secondary">
              Loading…
            </Typography>
          </Stack>
        ) : null}

        {!loading && sorted.length === 0 ? (
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                No mangas yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Start by adding your first title.
              </Typography>
              <Button sx={{ mt: 2 }} variant="contained" onClick={openAdd}>
                Add manga
              </Button>
            </CardContent>
          </Card>
        ) : null}

        <Stack spacing={2}>
          {sorted.map((m) => (
            <Card
              key={m.id}
              variant="outlined"
              sx={{
                overflow: 'hidden',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Stack direction={{ xs: 'column', sm: 'row' }}>
                <Box
                  sx={{
                    width: { xs: '100%', sm: 160 },
                    height: { xs: 240, sm: 160 },
                    bgcolor: 'rgba(255,255,255,0.06)',
                    flexShrink: 0,
                    position: 'relative',
                  }}
                >
                  <img
                    src={m.cover}
                    alt={`${m.title} cover`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(135deg, rgba(255,77,210,0.18), rgba(0,240,255,0.08) 40%, transparent 70%)',
                      pointerEvents: 'none',
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1, p: 2.2 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="h6" sx={{ flex: 1, fontWeight: 850 }}>
                      {m.title}
                    </Typography>
                    <IconButton aria-label="edit" onClick={() => openEdit(m)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton aria-label="delete" color="error" onClick={() => confirmDelete(m)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, flexWrap: 'wrap' }}>
                    <Chip
                      size="small"
                      label={m.genre}
                      sx={{
                        fontWeight: 700,
                        bgcolor: 'rgba(0,240,255,0.14)',
                        borderColor: 'rgba(0,240,255,0.22)',
                      }}
                      variant="outlined"
                    />
                    <Chip
                      size="small"
                      label={formatPrice(m.price)}
                      sx={{
                        fontWeight: 800,
                        bgcolor: 'rgba(255,190,11,0.14)',
                        borderColor: 'rgba(255,190,11,0.22)',
                      }}
                      variant="outlined"
                    />
                    <Box sx={{ flex: 1 }} />
                    <Typography variant="caption" color="text.secondary">
                      ID: {m.id}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Card>
          ))}
        </Stack>
      </Stack>

      <MangaDialog
        key={`${dialog.open ? 'open' : 'closed'}-${dialog.mode}-${dialog.initial?.id ?? 'new'}`}
        open={dialog.open}
        mode={dialog.mode}
        initialValue={dialog.initial}
        onClose={closeDialog}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={confirm.open}
        title="Delete manga?"
        description={confirm.item ? `This will permanently delete “${confirm.item.title}”.` : ''}
        confirmText="Delete"
        onClose={() => setConfirm({ open: false, item: null })}
        onConfirm={handleDelete}
      />
    </Container>
  )
}

