import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import ShareIcon from '@mui/icons-material/Share'
import StarIcon from '@mui/icons-material/Star'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import LayersIcon from '@mui/icons-material/Layers'
import DrawIcon from '@mui/icons-material/Draw'
import ApartmentIcon from '@mui/icons-material/Apartment'
import TagIcon from '@mui/icons-material/Tag'
import DevicesIcon from '@mui/icons-material/Devices'
import VerifiedIcon from '@mui/icons-material/Verified'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import BoltIcon from '@mui/icons-material/Bolt'
import ShieldIcon from '@mui/icons-material/Shield'
import ExploreIcon from '@mui/icons-material/Explore'
import PsychologyIcon from '@mui/icons-material/Psychology'
import SportsMmaIcon from '@mui/icons-material/SportsMma'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'

import { getManga, listMangas, updateManga, deleteManga, DEMO_MANGAS } from '../api/mangas'
import { MangaDialog } from '../components/MangaDialog'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { useStore } from '../context/StoreContext'

function formatPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return String(value ?? '')
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

function getGenreIcon(genre = '') {
  const g = genre.toLowerCase()
  if (g.includes('fantasy') || g.includes('dark')) return <ShieldIcon sx={{ fontSize: 14 }} />
  if (g.includes('action') || g.includes('shonen')) return <BoltIcon sx={{ fontSize: 14 }} />
  if (g.includes('adventure')) return <ExploreIcon sx={{ fontSize: 14 }} />
  if (g.includes('psychological') || g.includes('thriller')) return <PsychologyIcon sx={{ fontSize: 14 }} />
  if (g.includes('sports') || g.includes('martial')) return <SportsMmaIcon sx={{ fontSize: 14 }} />
  if (g.includes('supernatural') || g.includes('mystery')) return <AutoAwesomeIcon sx={{ fontSize: 14 }} />
  return <AutoStoriesIcon sx={{ fontSize: 14 }} />
}

export function MangaDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [manga, setManga] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dialog, setDialog] = useState({ open: false })
  const [confirm, setConfirm] = useState(false)

  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore()

  useEffect(() => {
    setLoading(true)
    getManga(id)
      .then((data) => {
        setManga(data)
      })
      .catch(() => {
        // Fallback: search in list or demo mangas
        listMangas()
          .then((data) => {
            const found = (Array.isArray(data) ? data : []).find((m) => String(m.id) === String(id))
            if (found) {
              setManga(found)
            } else {
              const demo = DEMO_MANGAS.find((m) => String(m.id) === String(id))
              setManga(demo ?? null)
            }
          })
          .catch(() => {
            const demo = DEMO_MANGAS.find((m) => String(m.id) === String(id))
            setManga(demo ?? null)
          })
      })
      .finally(() => setLoading(false))
  }, [id])

  async function handleEdit(payload) {
    try {
      await updateManga(manga.id, payload)
    } catch {
      // Local fallback
    }
    setManga((prev) => ({ ...prev, ...payload }))
    setDialog({ open: false })
  }

  async function handleDelete() {
    setConfirm(false)
    try {
      await deleteManga(manga.id)
    } catch {
      // Local fallback
    }
    navigate('/')
  }

  function handleShare() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      showToast('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <Stack alignItems="center" justifyContent="center" sx={{ minHeight: '65vh' }}>
        <CircularProgress sx={{ color: '#1a9fff' }} />
      </Stack>
    )
  }

  if (!manga) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: '#ffffff' }}>
          Title Not Found in Vault
        </Typography>
        <Button
          onClick={() => navigate('/')}
          startIcon={<ArrowBackIcon />}
          variant="contained"
          sx={{ bgcolor: '#1a9fff', color: '#ffffff' }}
        >
          Return to Store
        </Button>
      </Container>
    )
  }

  const isSaved = isWishlisted(manga.id)

  return (
    <Box sx={{ pb: 10 }}>
      {/* Top Breadcrumb Bar */}
      <Box sx={{ bgcolor: 'rgba(15, 19, 28, 0.95)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', py: 1.5 }}>
        <Container maxWidth="xl">
          <Button
            onClick={() => navigate('/')}
            startIcon={<ArrowBackIcon />}
            sx={{
              color: '#9ca3af',
              fontWeight: 700,
              fontSize: 13,
              '&:hover': { color: '#ffffff' },
            }}
          >
            All Store &gt; {manga.type ?? 'Manga'} &gt; {manga.title}
          </Button>
        </Container>
      </Box>

      {/* Product Content Header */}
      <Container maxWidth="xl" sx={{ pt: 4 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: { xs: 26, sm: 34, md: 40 },
            color: '#ffffff',
            mb: 3,
            lineHeight: 1.15,
          }}
        >
          {manga.title}
        </Typography>

        {/* 2-Column Steam Product Layout */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="flex-start">
          {/* Left: High-Resolution Real Cover Artwork in Glass Card */}
          <Box
            className="glass-card"
            sx={{
              width: { xs: '100%', sm: 340, md: 380 },
              flexShrink: 0,
              borderRadius: 2,
              overflow: 'hidden',
              mx: { xs: 'auto', md: 0 },
            }}
          >
            <Box
              component="img"
              src={manga.cover}
              alt={manga.title}
              sx={{
                width: '100%',
                aspectRatio: '2/3',
                objectFit: 'cover',
                display: 'block',
              }}
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </Box>

          {/* Right: Product Details & Purchase Actions */}
          <Box sx={{ flex: 1, width: '100%' }}>
            {/* Tag Badges with Specific Icons */}
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2, gap: 0.8 }}>
              <Chip
                icon={
                  manga.type === 'Manhwa' ? (
                    <LayersIcon sx={{ fontSize: '14px !important', color: '#ffffff !important' }} />
                  ) : (
                    <AutoStoriesIcon sx={{ fontSize: '14px !important', color: '#ffffff !important' }} />
                  )
                }
                label={manga.type ? manga.type.toUpperCase() : 'MANGA'}
                size="small"
                sx={{
                  bgcolor: manga.type === 'Manhwa' ? '#10b981' : '#1a9fff',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: 11,
                  borderRadius: 0.5,
                }}
              />

              <Chip
                icon={getGenreIcon(manga.genre)}
                label={manga.genre}
                size="small"
                sx={{
                  bgcolor: 'rgba(32, 39, 56, 0.9)',
                  color: '#cbd5e1',
                  fontWeight: 600,
                  fontSize: 11,
                  borderRadius: 0.5,
                  '& .MuiChip-icon': { color: '#1a9fff' },
                }}
              />

              {manga.status && (
                <Chip
                  icon={<VerifiedIcon sx={{ fontSize: '13px !important', color: '#10b981 !important' }} />}
                  label={manga.status}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(39, 49, 69, 0.8)',
                    color: '#e2e8f0',
                    fontWeight: 700,
                    fontSize: 11,
                    borderRadius: 0.5,
                  }}
                />
              )}
            </Stack>

            {/* Synopsis Description Panel with Glass Styling */}
            <Box
              className="glass-panel"
              sx={{
                p: 3,
                borderRadius: 1.5,
                mb: 3,
              }}
            >
              <Typography variant="overline" sx={{ color: '#6b7280', fontWeight: 800, letterSpacing: '0.08em' }}>
                SYNOPSIS & STORYLINE
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#d1d5db',
                  lineHeight: 1.7,
                  mt: 1,
                  fontSize: 15,
                }}
              >
                {manga.description ??
                  `Experience the world of ${manga.title}. A celebrated ${manga.genre} title featuring original artwork and official digital edition.`}
              </Typography>
            </Box>

            {/* Purchase Box with Glass Styling */}
            <Box
              className="glass-panel"
              sx={{
                p: 3,
                borderRadius: 1.5,
                mb: 3,
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: 18, color: '#ffffff', mb: 2 }}>
                Buy {manga.title} - Official Digital Edition
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="space-between"
                alignItems={{ sm: 'center' }}
                sx={{
                  p: 2,
                  bgcolor: 'rgba(14, 18, 26, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 1,
                }}
              >
                {/* Price Display */}
                <Stack direction="row" spacing={1.5} alignItems="center">
                  {manga.discount ? (
                    <Box
                      sx={{
                        bgcolor: '#10b981',
                        color: '#ffffff',
                        fontWeight: 900,
                        fontSize: 15,
                        px: 1.2,
                        py: 0.4,
                        borderRadius: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.4,
                      }}
                    >
                      <LocalOfferIcon sx={{ fontSize: 13 }} />
                      -{manga.discount}%
                    </Box>
                  ) : null}

                  {manga.originalPrice ? (
                    <Typography
                      sx={{ color: '#6b7280', textDecoration: 'line-through', fontWeight: 600, fontSize: 16 }}
                    >
                      {formatPrice(manga.originalPrice)}
                    </Typography>
                  ) : null}

                  <Typography sx={{ fontWeight: 900, fontSize: 28, color: '#ffffff' }}>
                    {formatPrice(manga.price)}
                  </Typography>
                </Stack>

                {/* Purchase Buttons */}
                <Stack direction="row" spacing={1.5}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingCartIcon />}
                    onClick={() => addToCart(manga)}
                    sx={{
                      bgcolor: '#1a9fff',
                      color: '#ffffff',
                      fontWeight: 800,
                      px: 4,
                      py: 1.2,
                      fontSize: 15,
                      '&:hover': { bgcolor: '#1583d4' },
                    }}
                  >
                    Add to Cart
                  </Button>
                  <IconButton
                    onClick={() => toggleWishlist(manga)}
                    sx={{
                      bgcolor: isSaved ? '#1a9fff' : 'rgba(28, 36, 54, 0.9)',
                      color: isSaved ? '#ffffff' : '#9ca3af',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: 1,
                      '&:hover': { color: '#ffffff', bgcolor: isSaved ? '#1583d4' : '#242f47' },
                    }}
                  >
                    {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                  </IconButton>
                  <IconButton
                    onClick={handleShare}
                    title="Share Title"
                    sx={{
                      bgcolor: 'rgba(28, 36, 54, 0.9)',
                      color: '#9ca3af',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: 1,
                      '&:hover': { color: '#ffffff', bgcolor: '#242f47' },
                    }}
                  >
                    <ShareIcon />
                  </IconButton>
                </Stack>
              </Stack>
            </Box>

            {/* Specifications & Specific Tile Icons Grid */}
            <Box
              className="glass-panel"
              sx={{
                p: 2.5,
                borderRadius: 1.5,
                mb: 3,
              }}
            >
              <Typography variant="overline" sx={{ color: '#6b7280', fontWeight: 800, letterSpacing: '0.08em' }}>
                VOLUME SPECIFICATIONS
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                  gap: 2,
                  mt: 1.5,
                }}
              >
                {/* Specific Author Tile */}
                <Box sx={{ p: 1.5, bgcolor: 'rgba(14, 18, 26, 0.6)', borderRadius: 1, border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.5 }}>
                    <DrawIcon sx={{ fontSize: 15, color: '#1a9fff' }} />
                    <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                      Author / Mangaka
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                    {manga.author ?? 'Official Artist'}
                  </Typography>
                </Box>

                {/* Specific Publisher Tile */}
                <Box sx={{ p: 1.5, bgcolor: 'rgba(14, 18, 26, 0.6)', borderRadius: 1, border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.5 }}>
                    <ApartmentIcon sx={{ fontSize: 15, color: '#10b981' }} />
                    <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                      Publisher
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                    {manga.publisher ?? 'Official License'}
                  </Typography>
                </Box>

                {/* Specific Format Tile */}
                <Box sx={{ p: 1.5, bgcolor: 'rgba(14, 18, 26, 0.6)', borderRadius: 1, border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.5 }}>
                    <DevicesIcon sx={{ fontSize: 15, color: '#f59e0b' }} />
                    <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                      Digital Format
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#ffffff' }}>
                    {manga.type === 'Manhwa' ? 'Vertical Webtoon' : 'HD Digital Volume'}
                  </Typography>
                </Box>

                {/* Specific ID Tile */}
                <Box sx={{ p: 1.5, bgcolor: 'rgba(14, 18, 26, 0.6)', borderRadius: 1, border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.5 }}>
                    <TagIcon sx={{ fontSize: 15, color: '#a855f7' }} />
                    <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                      Vault ID
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a9fff' }}>
                    #{manga.id}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Admin Management Toolbar */}
            <Stack direction="row" spacing={1.5}>
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => setDialog({ open: true })}
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.15)',
                  color: '#e5e7eb',
                  fontWeight: 600,
                  bgcolor: 'rgba(20, 24, 36, 0.8)',
                  '&:hover': { borderColor: '#1a9fff', bgcolor: '#1c2436' },
                }}
              >
                Edit Title Details
              </Button>
              <Button
                variant="outlined"
                startIcon={<DeleteIcon />}
                onClick={() => setConfirm(true)}
                sx={{
                  borderColor: 'rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  fontWeight: 600,
                  bgcolor: 'rgba(20, 24, 36, 0.8)',
                  '&:hover': { borderColor: '#ef4444', bgcolor: '#261418' },
                }}
              >
                Delete Title
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Container>

      <MangaDialog
        key={dialog.open ? 'open' : 'closed'}
        open={dialog.open}
        mode="edit"
        initialValue={manga}
        onClose={() => setDialog({ open: false })}
        onSubmit={handleEdit}
      />

      <ConfirmDialog
        open={confirm}
        title="Delete Title?"
        description={`Are you sure you want to delete "${manga.title}" from the store catalog?`}
        confirmText="Delete"
        onClose={() => setConfirm(false)}
        onConfirm={handleDelete}
      />
    </Box>
  )
}
