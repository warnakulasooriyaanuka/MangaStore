import {
  Alert,
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  InputBase,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import StorefrontIcon from '@mui/icons-material/Storefront'
import SettingsIcon from '@mui/icons-material/Settings'
import PersonIcon from '@mui/icons-material/Person'
import CloseIcon from '@mui/icons-material/Close'
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import LayersIcon from '@mui/icons-material/Layers'
import { NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useState } from 'react'

import { BrandMark } from './BrandMark'
import { CartDrawer } from './CartDrawer'
import { useStore } from '../context/StoreContext'

export function AppShell() {
  const isDesktop = useMediaQuery((t) => t.breakpoints.up('md'))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const [searchParams, setSearchParams] = useSearchParams()
  const currentQuery = searchParams.get('q') ?? ''
  const currentType = searchParams.get('type') ?? ''

  const { cartCount, wishlist, isCartOpen, setIsCartOpen, toast, hideToast } = useStore()

  function handleSearchChange(e) {
    const val = e.target.value
    const params = new URLSearchParams(searchParams)
    if (val) {
      params.set('q', val)
    } else {
      params.delete('q')
    }
    setSearchParams(params)
    if (location.pathname !== '/') {
      navigate(`/?${params.toString()}`)
    }
  }

  function handleTypeFilter(type) {
    const params = new URLSearchParams(searchParams)
    if (type) {
      params.set('type', type)
    } else {
      params.delete('type')
    }
    setSearchParams(params)
    if (location.pathname !== '/') {
      navigate(`/?${params.toString()}`)
    }
    setMobileMenuOpen(false)
  }

  function handleCategoryFilter(cat) {
    const params = new URLSearchParams(searchParams)
    if (cat === 'All') {
      params.delete('q')
    } else {
      params.set('q', cat)
    }
    setSearchParams(params)
    if (location.pathname !== '/') {
      navigate(`/?${params.toString()}`)
    }
    setMobileMenuOpen(false)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#0b0e14' }}>
      {/* ── Main Top Global Bar (Steam / Epic Games style) ── */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: '#10141f',
          borderBottom: '1px solid #1e2433',
          zIndex: (t) => t.zIndex.drawer + 1,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: 64, gap: { xs: 1, md: 2.5 } }}>
            {/* Mobile Menu Toggle */}
            {!isDesktop && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                sx={{ mr: 0.5, color: '#9ca3af' }}
              >
                {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            )}

            {/* Brand Logo & Name */}
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              onClick={() => {
                setSearchParams({})
                navigate('/')
              }}
              sx={{ cursor: 'pointer', flexShrink: 0 }}
            >
              <BrandMark size={32} />
              <Box>
                <Typography
                  sx={{
                    fontWeight: 900,
                    fontSize: 17,
                    letterSpacing: '0.04em',
                    lineHeight: 1.1,
                    color: '#ffffff',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  MANGA<span style={{ color: '#1a9fff' }}>STORE</span>
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#6b7280',
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    display: 'block',
                  }}
                >
                  MANGA &bull; MANHWA VAULT
                </Typography>
              </Box>
            </Stack>

            {/* Desktop Navigation Links: Manga vs Manhwa switchers */}
            {isDesktop && (
              <Stack direction="row" spacing={0.5} sx={{ ml: 1.5 }}>
                <Button
                  onClick={() => handleTypeFilter('')}
                  sx={{
                    color: !currentType && location.pathname === '/' ? '#1a9fff' : '#9ca3af',
                    fontWeight: 700,
                    fontSize: 13,
                    px: 1.6,
                    py: 0.7,
                    borderRadius: 1,
                    bgcolor: !currentType && location.pathname === '/' ? '#192030' : 'transparent',
                    '&:hover': { color: '#ffffff', bgcolor: '#161c2b' },
                  }}
                >
                  ALL STORE
                </Button>

                <Button
                  onClick={() => handleTypeFilter('Manga')}
                  startIcon={<AutoStoriesIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    color: currentType === 'Manga' ? '#1a9fff' : '#9ca3af',
                    fontWeight: 700,
                    fontSize: 13,
                    px: 1.6,
                    py: 0.7,
                    borderRadius: 1,
                    bgcolor: currentType === 'Manga' ? '#192030' : 'transparent',
                    '&:hover': { color: '#ffffff', bgcolor: '#161c2b' },
                  }}
                >
                  MANGAS
                </Button>

                <Button
                  onClick={() => handleTypeFilter('Manhwa')}
                  startIcon={<LayersIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    color: currentType === 'Manhwa' ? '#10b981' : '#9ca3af',
                    fontWeight: 700,
                    fontSize: 13,
                    px: 1.6,
                    py: 0.7,
                    borderRadius: 1,
                    bgcolor: currentType === 'Manhwa' ? '#122520' : 'transparent',
                    '&:hover': { color: '#ffffff', bgcolor: '#161c2b' },
                  }}
                >
                  MANHWAS
                </Button>
              </Stack>
            )}

            <Box sx={{ flex: 1 }} />

            {/* Global Search Bar */}
            <Box
              sx={{
                width: { xs: 140, sm: 220, md: 280 },
                display: 'flex',
                alignItems: 'center',
                bgcolor: '#161c2b',
                borderRadius: 1,
                px: 1.5,
                py: 0.4,
                border: '1px solid #232a3b',
                transition: 'border-color 0.2s',
                '&:focus-within': {
                  borderColor: '#1a9fff',
                  bgcolor: '#192030',
                },
              }}
            >
              <SearchIcon sx={{ color: '#6b7280', fontSize: 18, mr: 1, flexShrink: 0 }} />
              <InputBase
                placeholder="Search manga or manhwa..."
                value={currentQuery}
                onChange={handleSearchChange}
                sx={{
                  color: '#ffffff',
                  fontSize: 13,
                  width: '100%',
                  '& input::placeholder': { color: '#6b7280', opacity: 1 },
                }}
              />
            </Box>

            {/* Quick Action Icons: Wishlist, Cart & Profile */}
            <Stack direction="row" spacing={1} alignItems="center">
              {/* Wishlist Button */}
              <IconButton
                onClick={() => handleCategoryFilter('Top Seller')}
                title="Wishlist / Saved"
                sx={{
                  color: wishlist.length > 0 ? '#1a9fff' : '#9ca3af',
                  bgcolor: '#161c2b',
                  border: '1px solid #232a3b',
                  borderRadius: 1,
                  p: 0.9,
                  '&:hover': { color: '#ffffff', bgcolor: '#1e263a' },
                }}
              >
                <Badge badgeContent={wishlist.length} color="primary" sx={{ '& .MuiBadge-badge': { fontSize: 10, height: 16, minWidth: 16 } }}>
                  <BookmarkBorderIcon sx={{ fontSize: 18 }} />
                </Badge>
              </IconButton>

              {/* Shopping Cart Button */}
              <IconButton
                onClick={() => setIsCartOpen(true)}
                title="View Shopping Cart"
                sx={{
                  color: cartCount > 0 ? '#1a9fff' : '#9ca3af',
                  bgcolor: '#161c2b',
                  border: '1px solid #232a3b',
                  borderRadius: 1,
                  p: 0.9,
                  '&:hover': { color: '#ffffff', bgcolor: '#1e263a' },
                }}
              >
                <Badge badgeContent={cartCount} color="primary" sx={{ '& .MuiBadge-badge': { fontSize: 10, height: 16, minWidth: 16 } }}>
                  <ShoppingCartIcon sx={{ fontSize: 18 }} />
                </Badge>
              </IconButton>

              {/* User Profile */}
              <Avatar
                onClick={() => navigate('/profile')}
                sx={{
                  width: 34,
                  height: 34,
                  fontWeight: 800,
                  fontSize: 13,
                  bgcolor: '#1a9fff',
                  color: '#ffffff',
                  borderRadius: 1,
                  cursor: 'pointer',
                  border: '1px solid #2a7acc',
                }}
              >
                M
              </Avatar>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ── Sub Navigation Header (Categories & Quick Genre Tabs) ── */}
      <Box
        sx={{
          bgcolor: '#0d111a',
          borderBottom: '1px solid #181d2a',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
        }}
      >
        <Container maxWidth="xl">
          <Stack direction="row" spacing={3} alignItems="center" sx={{ py: 1.2, minWidth: 'max-content' }}>
            <Typography
              variant="caption"
              sx={{ color: '#6b7280', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}
            >
              SECTIONS:
            </Typography>

            <Typography
              onClick={() => handleTypeFilter('Manga')}
              sx={{
                fontSize: 13,
                fontWeight: currentType === 'Manga' ? 800 : 500,
                color: currentType === 'Manga' ? '#1a9fff' : '#9ca3af',
                cursor: 'pointer',
                '&:hover': { color: '#ffffff' },
              }}
            >
              📚 Manga Catalog
            </Typography>

            <Typography
              onClick={() => handleTypeFilter('Manhwa')}
              sx={{
                fontSize: 13,
                fontWeight: currentType === 'Manhwa' ? 800 : 500,
                color: currentType === 'Manhwa' ? '#10b981' : '#9ca3af',
                cursor: 'pointer',
                '&:hover': { color: '#ffffff' },
              }}
            >
              ⚡ Manhwa Webtoons
            </Typography>

            <Divider orientation="vertical" flexItem sx={{ borderColor: '#232a3b', height: 16, alignSelf: 'center' }} />

            {[
              { label: 'Dark Fantasy', q: 'Dark Fantasy' },
              { label: 'Action', q: 'Action' },
              { label: 'Adventure', q: 'Adventure' },
              { label: 'Psychological', q: 'Psychological' },
              { label: 'Martial Arts', q: 'Martial Arts' },
              { label: 'Shonen', q: 'Shonen' },
              { label: 'Special Offers', q: 'discounted' },
            ].map((tab) => {
              const active = currentQuery.toLowerCase().includes(tab.q.toLowerCase())
              return (
                <Typography
                  key={tab.label}
                  onClick={() => handleCategoryFilter(tab.q)}
                  sx={{
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                    color: active ? '#1a9fff' : '#9ca3af',
                    cursor: 'pointer',
                    transition: 'color 0.15s',
                    '&:hover': { color: '#ffffff' },
                  }}
                >
                  {tab.label}
                </Typography>
              )
            })}
          </Stack>
        </Container>
      </Box>

      {/* ── Mobile Navigation Drawer ── */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              bgcolor: '#0f131c',
              borderRight: '1px solid #1e2433',
              color: '#e5e7eb',
              p: 2,
            },
          },
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
          <BrandMark size={30} />
          <Typography sx={{ fontWeight: 800, fontSize: 16 }}>MANGASTORE</Typography>
        </Stack>

        <List disablePadding>
          <ListItemButton
            onClick={() => {
              handleTypeFilter('')
              navigate('/')
            }}
            sx={{ borderRadius: 1, mb: 0.5, bgcolor: !currentType && location.pathname === '/' ? '#192030' : 'transparent' }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#1a9fff' }}>
              <StorefrontIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="All Store" primaryTypographyProps={{ fontSize: 14, fontWeight: 700 }} />
          </ListItemButton>

          <ListItemButton
            onClick={() => handleTypeFilter('Manga')}
            sx={{ borderRadius: 1, mb: 0.5, bgcolor: currentType === 'Manga' ? '#192030' : 'transparent' }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#1a9fff' }}>
              <AutoStoriesIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Manga Titles" primaryTypographyProps={{ fontSize: 14, fontWeight: 700 }} />
          </ListItemButton>

          <ListItemButton
            onClick={() => handleTypeFilter('Manhwa')}
            sx={{ borderRadius: 1, mb: 1, bgcolor: currentType === 'Manhwa' ? '#122520' : 'transparent' }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#10b981' }}>
              <LayersIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Manhwa Webtoons" primaryTypographyProps={{ fontSize: 14, fontWeight: 700 }} />
          </ListItemButton>

          <Divider sx={{ borderColor: '#1e2433', my: 1.5 }} />

          <ListItemButton
            onClick={() => {
              navigate('/profile')
              setMobileMenuOpen(false)
            }}
            sx={{ borderRadius: 1, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#9ca3af' }}>
              <PersonIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="My Account" primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }} />
          </ListItemButton>

          <ListItemButton
            onClick={() => {
              navigate('/settings')
              setMobileMenuOpen(false)
            }}
            sx={{ borderRadius: 1, mb: 1 }}
          >
            <ListItemIcon sx={{ minWidth: 36, color: '#9ca3af' }}>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }} />
          </ListItemButton>
        </List>
      </Drawer>

      {/* ── Slide-in Shopping Cart Drawer ── */}
      <CartDrawer />

      {/* ── Real-time Notification Toast ── */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={hideToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={hideToast}
          severity={toast.severity}
          sx={{
            bgcolor: '#141824',
            color: '#ffffff',
            border: '1px solid #232a3b',
            boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
            fontWeight: 600,
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>

      {/* ── Main Router Outlet View ── */}
      <Box component="main" sx={{ flex: 1, bgcolor: '#0b0e14' }}>
        <Outlet />
      </Box>

      {/* ── Footer ── */}
      <Box component="footer" sx={{ bgcolor: '#080a0f', borderTop: '1px solid #161c2b', py: 4, mt: 'auto' }}>
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            justifyContent="space-between"
            alignItems={{ md: 'center' }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <BrandMark size={24} />
              <Typography sx={{ fontWeight: 800, fontSize: 14, color: '#ffffff' }}>
                MANGASTORE
              </Typography>
              <Typography variant="caption" sx={{ color: '#6b7280' }}>
                &copy; {new Date().getFullYear()} Official Manga & Manhwa Digital Store.
              </Typography>
            </Stack>

            <Stack direction="row" spacing={3} sx={{ color: '#9ca3af', fontSize: 12 }}>
              <Typography sx={{ cursor: 'pointer', '&:hover': { color: '#ffffff' } }} onClick={() => handleTypeFilter('Manga')}>
                Manga Volumes
              </Typography>
              <Typography sx={{ cursor: 'pointer', '&:hover': { color: '#ffffff' } }} onClick={() => handleTypeFilter('Manhwa')}>
                Manhwa Webtoons
              </Typography>
              <Typography sx={{ cursor: 'pointer', '&:hover': { color: '#ffffff' } }} onClick={() => navigate('/settings')}>
                Settings
              </Typography>
              <Typography sx={{ color: '#4b5563' }}>API: localhost:8081</Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  )
}
