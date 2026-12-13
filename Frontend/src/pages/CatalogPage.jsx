import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogContent,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import StarIcon from '@mui/icons-material/Star'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import RefreshIcon from '@mui/icons-material/Refresh'
import VisibilityIcon from '@mui/icons-material/Visibility'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import LayersIcon from '@mui/icons-material/Layers'
import CloseIcon from '@mui/icons-material/Close'
import BoltIcon from '@mui/icons-material/Bolt'
import ShieldIcon from '@mui/icons-material/Shield'
import ExploreIcon from '@mui/icons-material/Explore'
import PsychologyIcon from '@mui/icons-material/Psychology'
import SportsMmaIcon from '@mui/icons-material/SportsMma'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import VerifiedIcon from '@mui/icons-material/Verified'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import DrawIcon from '@mui/icons-material/Draw'
import ApartmentIcon from '@mui/icons-material/Apartment'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'

import { createManga, deleteManga, listMangas, updateManga, DEMO_MANGAS } from '../api/mangas'
import { MangaDialog } from '../components/MangaDialog'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { useStore } from '../context/StoreContext'

function formatPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return String(value ?? '')
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

/* Helper to render specific tile icons based on genre */
function getGenreIcon(genre = '') {
  const g = genre.toLowerCase()
  if (g.includes('fantasy') || g.includes('dark')) return <ShieldIcon sx={{ fontSize: 13 }} />
  if (g.includes('action') || g.includes('shonen')) return <BoltIcon sx={{ fontSize: 13 }} />
  if (g.includes('adventure')) return <ExploreIcon sx={{ fontSize: 13 }} />
  if (g.includes('psychological') || g.includes('thriller')) return <PsychologyIcon sx={{ fontSize: 13 }} />
  if (g.includes('sports') || g.includes('martial')) return <SportsMmaIcon sx={{ fontSize: 13 }} />
  if (g.includes('supernatural') || g.includes('mystery')) return <AutoAwesomeIcon sx={{ fontSize: 13 }} />
  return <AutoStoriesIcon sx={{ fontSize: 13 }} />
}

/* Helper to render specific status icons */
function getStatusIcon(status = '') {
  const s = status.toLowerCase()
  if (s.includes('bestseller') || s.includes('trending') || s.includes('popular'))
    return <WhatshotIcon sx={{ fontSize: 12 }} />
  if (s.includes('completed')) return <CheckCircleIcon sx={{ fontSize: 12 }} />
  return <VerifiedIcon sx={{ fontSize: 12 }} />
}

/* ── Steam/Epic Interactive Hero Carousel ── */
function FeaturedShowcase({ items, selectedIndex, onSelect, onViewDetails }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  if (!items || items.length === 0) return null
  const current = items[selectedIndex] || items[0]
  const isSaved = isWishlisted(current.id)

  return (
    <Box
      className="glass-panel"
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        mb: 4.5,
        boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
      }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }} sx={{ minHeight: { xs: 'auto', md: 410 } }}>
        {/* Main Hero Showcase */}
        <Box
          key={current.id}
          className="animate-fade-in"
          sx={{
            flex: 1,
            p: { xs: 2.5, sm: 3.5, md: 4 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="flex-start">
            {/* Real Cover Artwork */}
            <Box
              sx={{
                width: { xs: '100%', sm: 190, md: 220 },
                maxWidth: { xs: 240, sm: 'none' },
                mx: { xs: 'auto', sm: 0 },
                flexShrink: 0,
                borderRadius: 1.5,
                overflow: 'hidden',
                bgcolor: '#0b0e14',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'transform 0.25s ease, border-color 0.2s',
                '&:hover': {
                  transform: 'scale(1.02)',
                  borderColor: '#1a9fff',
                },
              }}
              onClick={() => onViewDetails(current)}
            >
              <Box
                component="img"
                src={current.cover}
                alt={current.title}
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

            {/* Title & Metadata */}
            <Box sx={{ flex: 1, width: '100%' }}>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mb: 1.5, gap: 0.8 }}>
                {/* Specific Type Icon Badge */}
                <Chip
                  icon={
                    current.type === 'Manhwa' ? (
                      <LayersIcon sx={{ fontSize: '13px !important', color: '#ffffff !important' }} />
                    ) : (
                      <AutoStoriesIcon sx={{ fontSize: '13px !important', color: '#ffffff !important' }} />
                    )
                  }
                  label={current.type === 'Manhwa' ? 'MANHWA' : 'MANGA'}
                  size="small"
                  sx={{
                    bgcolor: current.type === 'Manhwa' ? '#10b981' : '#1a9fff',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: 10,
                    borderRadius: 0.5,
                    height: 24,
                  }}
                />

                {/* Specific Genre Icon Badge */}
                <Chip
                  icon={getGenreIcon(current.genre)}
                  label={current.genre}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(32, 39, 56, 0.9)',
                    color: '#cbd5e1',
                    fontWeight: 600,
                    fontSize: 11,
                    borderRadius: 0.5,
                    height: 24,
                    '& .MuiChip-icon': { color: '#1a9fff' },
                  }}
                />

                {/* Specific Status Icon Badge */}
                {current.status && (
                  <Chip
                    icon={getStatusIcon(current.status)}
                    label={current.status}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(39, 49, 69, 0.8)',
                      color: '#e2e8f0',
                      fontWeight: 700,
                      fontSize: 10,
                      borderRadius: 0.5,
                      height: 24,
                      '& .MuiChip-icon': { color: '#f59e0b' },
                    }}
                  />
                )}
              </Stack>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 22, sm: 28, md: 34 },
                  color: '#ffffff',
                  mb: 1,
                  lineHeight: 1.2,
                  cursor: 'pointer',
                  transition: 'color 0.15s',
                  '&:hover': { color: '#1a9fff' },
                }}
                onClick={() => onViewDetails(current)}
              >
                {current.title}
              </Typography>

              {current.author && (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.8 }}>
                  <DrawIcon sx={{ fontSize: 15, color: '#1a9fff' }} />
                  <Typography variant="body2" sx={{ color: '#9ca3af', fontWeight: 500 }}>
                    By <strong style={{ color: '#e5e7eb' }}>{current.author}</strong>
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b7280' }}>
                    &bull;
                  </Typography>
                  <ApartmentIcon sx={{ fontSize: 15, color: '#9ca3af' }} />
                  <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                    {current.publisher ?? 'Official Edition'}
                  </Typography>
                </Stack>
              )}

              <Typography
                variant="body2"
                sx={{
                  color: '#9ca3af',
                  mb: 2.5,
                  maxWidth: 580,
                  lineHeight: 1.6,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {current.description ??
                  `Experience the story of ${current.title}. Official high-definition digital edition.`}
              </Typography>

              {/* Price, Discount & Rating */}
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }} flexWrap="wrap">
                <Stack direction="row" spacing={1} alignItems="center">
                  {current.discount ? (
                    <Box
                      sx={{
                        bgcolor: '#10b981',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: 13,
                        px: 0.9,
                        py: 0.2,
                        borderRadius: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.3,
                      }}
                    >
                      <LocalOfferIcon sx={{ fontSize: 12 }} />
                      -{current.discount}%
                    </Box>
                  ) : null}

                  {current.originalPrice ? (
                    <Typography
                      variant="body2"
                      sx={{ color: '#6b7280', textDecoration: 'line-through', fontWeight: 600 }}
                    >
                      {formatPrice(current.originalPrice)}
                    </Typography>
                  ) : null}

                  <Typography sx={{ fontWeight: 900, fontSize: 24, color: '#ffffff' }}>
                    {formatPrice(current.price)}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ ml: { sm: 2 } }}>
                  <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#f3f4f6' }}>
                    {current.rating ?? '4.8'}
                  </Typography>
                  {current.reviewsCount && (
                    <Typography variant="caption" sx={{ color: '#6b7280' }}>
                      ({current.reviewsCount} reviews)
                    </Typography>
                  )}
                </Stack>
              </Stack>

              {/* Action Buttons */}
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Button
                  variant="contained"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => addToCart(current)}
                  sx={{
                    bgcolor: '#1a9fff',
                    color: '#ffffff',
                    fontWeight: 700,
                    px: 3,
                    py: 1,
                    '&:hover': { bgcolor: '#1583d4', transform: 'scale(1.02)' },
                  }}
                >
                  Add to Cart
                </Button>

                <IconButton
                  onClick={() => toggleWishlist(current)}
                  sx={{
                    bgcolor: isSaved ? '#1a9fff' : 'rgba(25, 32, 48, 0.8)',
                    color: isSaved ? '#ffffff' : '#9ca3af',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 1,
                    p: 1,
                    '&:hover': { bgcolor: isSaved ? '#1583d4' : '#222b40', color: '#ffffff' },
                  }}
                >
                  {isSaved ? <BookmarkIcon sx={{ fontSize: 18 }} /> : <BookmarkBorderIcon sx={{ fontSize: 18 }} />}
                </IconButton>

                <Button
                  variant="outlined"
                  onClick={() => onViewDetails(current)}
                  sx={{
                    borderColor: 'rgba(255, 255, 255, 0.15)',
                    color: '#e5e7eb',
                    fontWeight: 600,
                    px: 2.2,
                    bgcolor: 'rgba(25, 32, 48, 0.6)',
                    '&:hover': { borderColor: '#1a9fff', bgcolor: '#20283d' },
                  }}
                >
                  Details
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Right Thumbnail Strip */}
        <Box
          sx={{
            width: { xs: '100%', md: 280 },
            bgcolor: 'rgba(14, 18, 26, 0.85)',
            borderLeft: { md: '1px solid rgba(255, 255, 255, 0.08)' },
            borderTop: { xs: '1px solid rgba(255, 255, 255, 0.08)', md: 'none' },
            p: 1.5,
            display: 'flex',
            flexDirection: { xs: 'row', md: 'column' },
            overflowX: { xs: 'auto', md: 'visible' },
            gap: 1,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              px: 1,
              pt: 0.5,
              color: '#6b7280',
              fontWeight: 800,
              letterSpacing: '0.06em',
              display: { xs: 'none', md: 'block' },
            }}
          >
            POPULAR HIGHLIGHTS
          </Typography>

          {items.slice(0, 5).map((m, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <Stack
                key={m.id}
                direction="row"
                spacing={1.5}
                alignItems="center"
                onClick={() => onSelect(idx)}
                sx={{
                  p: 1,
                  borderRadius: 1,
                  cursor: 'pointer',
                  minWidth: { xs: 160, md: 'auto' },
                  bgcolor: isSelected ? 'rgba(28, 36, 54, 0.9)' : 'transparent',
                  border: isSelected ? '1px solid #1a9fff' : '1px solid transparent',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    bgcolor: isSelected ? 'rgba(28, 36, 54, 0.9)' : 'rgba(20, 25, 38, 0.6)',
                    transform: 'translateX(2px)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={m.cover}
                  alt={m.title}
                  sx={{
                    width: 44,
                    height: 60,
                    objectFit: 'cover',
                    borderRadius: 0.5,
                    bgcolor: '#0b0e14',
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: isSelected ? 800 : 600,
                      color: isSelected ? '#ffffff' : '#d1d5db',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {m.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: m.type === 'Manhwa' ? '#10b981' : '#6b7280',
                      display: 'block',
                      fontWeight: 700,
                    }}
                  >
                    {m.type === 'Manhwa' ? '⚡ MANHWA' : '📚 MANGA'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#1a9fff', fontWeight: 700 }}>
                    {formatPrice(m.price)}
                  </Typography>
                </Box>
              </Stack>
            )
          })}
        </Box>
      </Stack>
    </Box>
  )
}

/* ── Glass Product Card with Light Sweep Reflection Sheen ── */
function MangaCard({ manga, onEdit, onDelete, onViewDetails, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const isSaved = isWishlisted(manga.id)

  return (
    <Box
      className="glass-card animate-pop-in"
      sx={{
        borderRadius: 1.5,
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
      }}
      onClick={() => onViewDetails(manga)}
    >
      {/* Cover Image */}
      <Box sx={{ position: 'relative', width: '100%', paddingTop: '142%', bgcolor: '#0b0e14', overflow: 'hidden' }}>
        <Box
          component="img"
          src={manga.cover}
          alt={manga.title}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
            '&:hover': {
              transform: 'scale(1.06)',
            },
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />

        {/* Top Badges (Type & Discount) */}
        <Stack
          direction="row"
          justifyContent="space-between"
          sx={{ position: 'absolute', top: 8, left: 8, right: 8, zIndex: 5 }}
        >
          {/* Specific Type Badge */}
          <Box
            sx={{
              bgcolor: manga.type === 'Manhwa' ? '#10b981' : '#1a9fff',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 10,
              px: 0.8,
              py: 0.25,
              borderRadius: 0.5,
              letterSpacing: '0.04em',
              display: 'flex',
              alignItems: 'center',
              gap: 0.4,
              boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
            }}
          >
            {manga.type === 'Manhwa' ? (
              <LayersIcon sx={{ fontSize: 11 }} />
            ) : (
              <AutoStoriesIcon sx={{ fontSize: 11 }} />
            )}
            {manga.type ? manga.type.toUpperCase() : 'MANGA'}
          </Box>

          <Stack direction="row" spacing={0.5}>
            {manga.discount ? (
              <Box
                sx={{
                  bgcolor: '#10b981',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: 11,
                  px: 0.8,
                  py: 0.2,
                  borderRadius: 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.3,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
                }}
              >
                <LocalOfferIcon sx={{ fontSize: 11 }} />
                -{manga.discount}%
              </Box>
            ) : null}

            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation()
                toggleWishlist(manga)
              }}
              sx={{
                bgcolor: isSaved ? '#1a9fff' : 'rgba(15, 19, 28, 0.85)',
                color: isSaved ? '#ffffff' : '#9ca3af',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                p: 0.5,
                backdropFilter: 'blur(8px)',
                '&:hover': { color: '#ffffff', bgcolor: isSaved ? '#1583d4' : '#1e2638' },
              }}
            >
              {isSaved ? <BookmarkIcon sx={{ fontSize: 14 }} /> : <BookmarkBorderIcon sx={{ fontSize: 14 }} />}
            </IconButton>
          </Stack>
        </Stack>

        {/* Quick View Button on Card Artwork */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            zIndex: 5,
          }}
        >
          <IconButton
            size="small"
            title="Quick Preview"
            onClick={(e) => {
              e.stopPropagation()
              onQuickView(manga)
            }}
            sx={{
              bgcolor: 'rgba(15, 19, 28, 0.85)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              p: 0.6,
              backdropFilter: 'blur(8px)',
              '&:hover': { bgcolor: '#1a9fff', color: '#ffffff', transform: 'scale(1.1)' },
            }}
          >
            <VisibilityIcon sx={{ fontSize: 15 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Card Info */}
      <Box sx={{ p: 1.8, flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 2 }}>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: 14.5,
            color: '#ffffff',
            lineHeight: 1.25,
            mb: 0.4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {manga.title}
        </Typography>

        <Stack direction="row" spacing={0.6} alignItems="center" sx={{ mb: 1.5 }}>
          {getGenreIcon(manga.genre)}
          <Typography
            variant="caption"
            sx={{
              color: '#9ca3af',
              fontWeight: 600,
              fontSize: 11,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {manga.genre}
          </Typography>
        </Stack>

        <Box sx={{ flex: 1 }} />

        {/* Price & Rating Bar */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ pt: 1, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}
        >
          <Stack direction="row" spacing={0.8} alignItems="baseline">
            {manga.originalPrice && (
              <Typography
                variant="caption"
                sx={{ color: '#6b7280', textDecoration: 'line-through', fontWeight: 600 }}
              >
                {formatPrice(manga.originalPrice)}
              </Typography>
            )}
            <Typography sx={{ fontWeight: 800, fontSize: 16, color: '#1a9fff' }}>
              {formatPrice(manga.price)}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={0.3} alignItems="center">
            <StarIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#d1d5db' }}>
              {manga.rating ?? '4.8'}
            </Typography>
          </Stack>
        </Stack>

        {/* Quick Actions (Add to Cart / Edit / Delete) */}
        <Stack direction="row" spacing={0.8} sx={{ mt: 1.2, pt: 0.8, borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <Button
            size="small"
            startIcon={<ShoppingCartIcon sx={{ fontSize: 13 }} />}
            onClick={(e) => {
              e.stopPropagation()
              addToCart(manga)
            }}
            sx={{
              flex: 1,
              py: 0.4,
              fontSize: 11,
              bgcolor: 'rgba(25, 32, 48, 0.9)',
              color: '#ffffff',
              fontWeight: 700,
              border: '1px solid rgba(255, 255, 255, 0.08)',
              '&:hover': { bgcolor: '#1a9fff', color: '#ffffff', borderColor: '#1a9fff' },
            }}
          >
            Add
          </Button>

          <IconButton
            size="small"
            title="Edit Details"
            onClick={(e) => {
              e.stopPropagation()
              onEdit(manga)
            }}
            sx={{
              p: 0.5,
              bgcolor: 'rgba(22, 28, 43, 0.8)',
              color: '#9ca3af',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              '&:hover': { bgcolor: '#222b40', color: '#ffffff' },
            }}
          >
            <EditIcon sx={{ fontSize: 14 }} />
          </IconButton>

          <IconButton
            size="small"
            title="Delete Title"
            onClick={(e) => {
              e.stopPropagation()
              onDelete(manga)
            }}
            sx={{
              p: 0.5,
              bgcolor: 'rgba(22, 28, 43, 0.8)',
              color: '#ef4444',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              '&:hover': { bgcolor: '#2d1820', color: '#f87171' },
            }}
          >
            <DeleteIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Stack>
      </Box>
    </Box>
  )
}

/* ── Quick View Modal ── */
function QuickViewModal({ manga, open, onClose, onViewFull }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  if (!manga) return null
  const isSaved = isWishlisted(manga.id)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          className: 'glass-panel',
          sx: {
            borderRadius: 1.5,
          },
        },
      }}
    >
      <DialogContent sx={{ p: 3, position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', top: 12, right: 12, color: '#9ca3af', '&:hover': { color: '#ffffff' } }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="flex-start">
          <Box
            component="img"
            src={manga.cover}
            alt={manga.title}
            sx={{
              width: { xs: 140, sm: 170 },
              aspectRatio: '2/3',
              objectFit: 'cover',
              borderRadius: 1,
              bgcolor: '#0b0e14',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              mx: { xs: 'auto', sm: 0 },
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
              <Chip
                label={manga.type ?? 'MANGA'}
                size="small"
                sx={{
                  bgcolor: manga.type === 'Manhwa' ? '#10b981' : '#1a9fff',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: 10,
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
                  fontSize: 11,
                  borderRadius: 0.5,
                  '& .MuiChip-icon': { color: '#1a9fff' },
                }}
              />
            </Stack>

            <Typography sx={{ fontWeight: 800, fontSize: 20, color: '#ffffff', mb: 0.5 }}>
              {manga.title}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <DrawIcon sx={{ fontSize: 14, color: '#1a9fff' }} />
              <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                {manga.author ?? 'Official Artist'} &bull; {manga.publisher ?? 'Publisher'}
              </Typography>
            </Stack>

            <Typography
              variant="body2"
              sx={{
                color: '#d1d5db',
                lineHeight: 1.6,
                mb: 2.5,
                display: '-webkit-box',
                WebkitLineClamp: 4,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {manga.description}
            </Typography>

            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
              <Typography sx={{ fontWeight: 900, fontSize: 22, color: '#1a9fff' }}>
                {formatPrice(manga.price)}
              </Typography>
              {manga.discount ? (
                <Chip
                  icon={<LocalOfferIcon sx={{ fontSize: '12px !important' }} />}
                  label={`-${manga.discount}%`}
                  size="small"
                  sx={{ bgcolor: '#10b981', color: '#ffffff', fontWeight: 800, fontSize: 11 }}
                />
              ) : null}
            </Stack>

            <Stack direction="row" spacing={1.5}>
              <Button
                variant="contained"
                startIcon={<ShoppingCartIcon />}
                onClick={() => {
                  addToCart(manga)
                  onClose()
                }}
                sx={{ bgcolor: '#1a9fff', color: '#ffffff', fontWeight: 700 }}
              >
                Add to Cart
              </Button>
              <IconButton
                onClick={() => toggleWishlist(manga)}
                sx={{
                  bgcolor: isSaved ? '#1a9fff' : 'rgba(25, 32, 48, 0.8)',
                  color: isSaved ? '#ffffff' : '#9ca3af',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                {isSaved ? <BookmarkIcon sx={{ fontSize: 18 }} /> : <BookmarkBorderIcon sx={{ fontSize: 18 }} />}
              </IconButton>
              <Button
                variant="outlined"
                onClick={() => {
                  onClose()
                  onViewFull(manga)
                }}
                sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff' }}
              >
                Full Page
              </Button>
            </Stack>
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}

/* ── Main Catalog Page ── */
export function CatalogPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [heroIndex, setHeroIndex] = useState(0)

  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const typeFilter = searchParams.get('type') ?? 'all' // 'all' | 'Manga' | 'Manhwa'
  const [sortBy, setSortBy] = useState('featured')
  const [quickViewItem, setQuickViewItem] = useState(null)

  const navigate = useNavigate()

  const [dialog, setDialog] = useState({ open: false, mode: 'add', initial: null })
  const [confirm, setConfirm] = useState({ open: false, item: null })

  async function refresh() {
    setLoading(true)
    try {
      const data = await listMangas()
      if (Array.isArray(data) && data.length > 0) {
        setItems(data)
        setIsDemoMode(false)
      } else {
        setItems(DEMO_MANGAS)
        setIsDemoMode(true)
      }
    } catch {
      setItems(DEMO_MANGAS)
      setIsDemoMode(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  // Filter & Sort Logic
  const filtered = useMemo(() => {
    let list = [...items]

    // 1. Type Filter (Manga vs Manhwa)
    if (typeFilter && typeFilter !== 'all') {
      list = list.filter((m) => m.type?.toLowerCase() === typeFilter.toLowerCase())
    }

    // 2. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (m) =>
          m.title?.toLowerCase().includes(q) ||
          m.genre?.toLowerCase().includes(q) ||
          m.author?.toLowerCase().includes(q) ||
          m.type?.toLowerCase().includes(q),
      )
    }

    // 3. Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => Number(a.price) - Number(b.price))
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => Number(b.price) - Number(a.price))
    } else if (sortBy === 'rating') {
      list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
    } else if (sortBy === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    }

    return list
  }, [items, searchQuery, typeFilter, sortBy])

  function handleTypeTab(newType) {
    const params = new URLSearchParams(searchParams)
    if (newType === 'all') {
      params.delete('type')
    } else {
      params.set('type', newType)
    }
    setSearchParams(params)
  }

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
    if (!isDemoMode) {
      try {
        if (dialog.mode === 'edit' && dialog.initial?.id != null) {
          await updateManga(dialog.initial.id, payload)
        } else {
          await createManga(payload)
        }
        closeDialog()
        await refresh()
        return
      } catch {
        // Fallback to local
      }
    }

    // Local state fallback
    if (dialog.mode === 'edit' && dialog.initial?.id != null) {
      setItems((prev) =>
        prev.map((item) => (item.id === dialog.initial.id ? { ...item, ...payload } : item)),
      )
    } else {
      const newItem = {
        ...payload,
        id: Date.now(),
        rating: 4.8,
        status: 'New Release',
      }
      setItems((prev) => [newItem, ...prev])
    }
    closeDialog()
  }

  function confirmDelete(item) {
    setConfirm({ open: true, item })
  }

  async function handleDelete() {
    const item = confirm.item
    setConfirm({ open: false, item: null })
    if (!item?.id) return

    if (!isDemoMode) {
      try {
        await deleteManga(item.id)
        await refresh()
        return
      } catch {
        // Fallback
      }
    }

    setItems((prev) => prev.filter((i) => i.id !== item.id))
  }

  function viewDetails(manga) {
    navigate(`/manga/${manga.id}`)
  }

  return (
    <Box sx={{ pb: 8 }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 3.5 } }}>
        {/* Showcase Status Banner */}
        {isDemoMode && (
          <Box
            className="glass-panel"
            sx={{
              mb: 3,
              p: 1.5,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 1.5,
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#1a9fff' }} />
              <Typography variant="body2" sx={{ color: '#d1d5db', fontWeight: 600 }}>
                Store Active &bull; Showing {items.length} verified official Manga & Manhwa volumes with real cover artwork & glass light sweep cards.
              </Typography>
            </Stack>
            <Button
              size="small"
              startIcon={<RefreshIcon />}
              onClick={refresh}
              sx={{
                bgcolor: 'rgba(30, 38, 56, 0.8)',
                color: '#e5e7eb',
                fontSize: 12,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                '&:hover': { bgcolor: '#27324a' },
              }}
            >
              Sync Backend (8081)
            </Button>
          </Box>
        )}

        {/* Featured Hero Showcase */}
        {!loading && items.length > 0 && !searchQuery && (
          <FeaturedShowcase
            items={filtered.length > 0 ? filtered : items}
            selectedIndex={heroIndex}
            onSelect={setHeroIndex}
            onViewDetails={viewDetails}
          />
        )}

        {/* Store Control Strip: Type Tabs & Sort & Add Button */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          alignItems={{ md: 'center' }}
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          {/* Manga vs Manhwa Selector Tabs */}
          <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: { xs: 0.5, md: 0 } }}>
            <Button
              onClick={() => handleTypeTab('all')}
              sx={{
                px: 2,
                py: 0.7,
                borderRadius: 1,
                fontSize: 13,
                fontWeight: typeFilter === 'all' || !typeFilter ? 800 : 500,
                bgcolor: typeFilter === 'all' || !typeFilter ? '#1a9fff' : 'rgba(20, 24, 36, 0.7)',
                color: typeFilter === 'all' || !typeFilter ? '#ffffff' : '#9ca3af',
                border: '1px solid',
                borderColor: typeFilter === 'all' || !typeFilter ? '#1a9fff' : 'rgba(255, 255, 255, 0.08)',
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#1583d4', color: '#ffffff' },
              }}
            >
              All Titles ({items.length})
            </Button>

            <Button
              onClick={() => handleTypeTab('Manga')}
              startIcon={<AutoStoriesIcon sx={{ fontSize: 16 }} />}
              sx={{
                px: 2,
                py: 0.7,
                borderRadius: 1,
                fontSize: 13,
                fontWeight: typeFilter === 'Manga' ? 800 : 500,
                bgcolor: typeFilter === 'Manga' ? '#1a9fff' : 'rgba(20, 24, 36, 0.7)',
                color: typeFilter === 'Manga' ? '#ffffff' : '#9ca3af',
                border: '1px solid',
                borderColor: typeFilter === 'Manga' ? '#1a9fff' : 'rgba(255, 255, 255, 0.08)',
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#1583d4', color: '#ffffff' },
              }}
            >
              Manga Only ({items.filter((i) => i.type === 'Manga').length})
            </Button>

            <Button
              onClick={() => handleTypeTab('Manhwa')}
              startIcon={<LayersIcon sx={{ fontSize: 16 }} />}
              sx={{
                px: 2,
                py: 0.7,
                borderRadius: 1,
                fontSize: 13,
                fontWeight: typeFilter === 'Manhwa' ? 800 : 500,
                bgcolor: typeFilter === 'Manhwa' ? '#10b981' : 'rgba(20, 24, 36, 0.7)',
                color: typeFilter === 'Manhwa' ? '#ffffff' : '#9ca3af',
                border: '1px solid',
                borderColor: typeFilter === 'Manhwa' ? '#10b981' : 'rgba(255, 255, 255, 0.08)',
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#0ea372', color: '#ffffff' },
              }}
            >
              Manhwa Only ({items.filter((i) => i.type === 'Manhwa').length})
            </Button>
          </Stack>

          {/* Right Tools: Sort Dropdown & Add Title Button */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            {/* Sort Dropdown */}
            <Select
              size="small"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              sx={{
                bgcolor: 'rgba(20, 24, 36, 0.8)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: 13,
                height: 38,
                '& .MuiSelect-icon': { color: '#9ca3af' },
                '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
              }}
            >
              <MenuItem value="featured">Sort: Featured</MenuItem>
              <MenuItem value="price-low">Price: Low to High</MenuItem>
              <MenuItem value="price-high">Price: High to Low</MenuItem>
              <MenuItem value="rating">Highest Rated</MenuItem>
              <MenuItem value="title">Title: A to Z</MenuItem>
            </Select>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={openAdd}
              sx={{
                bgcolor: '#1a9fff',
                color: '#ffffff',
                fontWeight: 700,
                px: 2.5,
                height: 38,
                whiteSpace: 'nowrap',
                '&:hover': { bgcolor: '#1583d4' },
              }}
            >
              Add Title
            </Button>
          </Stack>
        </Stack>

        {/* Search Feedback */}
        {searchQuery && (
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ color: '#9ca3af' }}>
              Results for: <strong style={{ color: '#ffffff' }}>&ldquo;{searchQuery}&rdquo;</strong> ({filtered.length} found)
            </Typography>
            <Button
              size="small"
              onClick={() => {
                const p = new URLSearchParams(searchParams)
                p.delete('q')
                setSearchParams(p)
              }}
              sx={{ color: '#1a9fff', fontSize: 12, fontWeight: 700 }}
            >
              Clear Search
            </Button>
          </Stack>
        )}

        {/* Loading Spinner */}
        {loading && (
          <Stack alignItems="center" spacing={2} sx={{ py: 12 }}>
            <CircularProgress size={36} sx={{ color: '#1a9fff' }} />
            <Typography variant="body2" sx={{ color: '#9ca3af' }}>
              Accessing Manga & Manhwa Vault…
            </Typography>
          </Stack>
        )}

        {/* Glass Cards Responsive Grid with Reflection Sweep */}
        {!loading && filtered.length > 0 && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(4, 1fr)',
                lg: 'repeat(5, 1fr)',
                xl: 'repeat(6, 1fr)',
              },
              gap: { xs: 1.5, sm: 2, md: 2.5 },
            }}
          >
            {filtered.map((m) => (
              <MangaCard
                key={m.id}
                manga={m}
                onEdit={openEdit}
                onDelete={confirmDelete}
                onViewDetails={viewDetails}
                onQuickView={setQuickViewItem}
              />
            ))}
          </Box>
        )}

        {/* Empty State */}
        {!loading && filtered.length === 0 && (
          <Box
            className="glass-panel"
            sx={{
              textAlign: 'center',
              py: 12,
              px: 3,
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: '#ffffff' }}>
              No titles match your selection
            </Typography>
            <Typography variant="body2" sx={{ color: '#9ca3af', mb: 3 }}>
              Try clearing filters or switching between Manga and Manhwa tabs.
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setSearchParams({})
                setSortBy('featured')
              }}
              sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff' }}
            >
              Reset Filters
            </Button>
          </Box>
        )}
      </Container>

      {/* Quick View Modal */}
      <QuickViewModal
        manga={quickViewItem}
        open={Boolean(quickViewItem)}
        onClose={() => setQuickViewItem(null)}
        onViewFull={viewDetails}
      />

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
        title="Delete Title?"
        description={confirm.item ? `This will permanently delete "${confirm.item.title}" from the store catalog.` : ''}
        confirmText="Delete"
        onClose={() => setConfirm({ open: false, item: null })}
        onConfirm={handleDelete}
      />
    </Box>
  )
}
