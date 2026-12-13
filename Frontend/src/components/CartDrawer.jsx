import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

function formatPrice(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return String(value ?? '')
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, cartCount, showToast } =
    useStore()
  const navigate = useNavigate()

  function handleCheckout() {
    showToast(`Order placed for ${cartCount} item(s)! Total: ${formatPrice(cartTotal)}`)
    setIsCartOpen(false)
  }

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 400 },
            bgcolor: '#121622',
            borderLeft: '1px solid #232a3b',
            color: '#e5e7eb',
            display: 'flex',
            flexDirection: 'column',
          },
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ p: 2.5, borderBottom: '1px solid #1e2433' }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <ShoppingCartIcon sx={{ color: '#1a9fff', fontSize: 22 }} />
          <Typography sx={{ fontWeight: 800, fontSize: 18, color: '#ffffff' }}>
            Shopping Cart ({cartCount})
          </Typography>
        </Stack>
        <IconButton onClick={() => setIsCartOpen(false)} sx={{ color: '#9ca3af', '&:hover': { color: '#ffffff' } }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Stack>

      {/* Cart Items List */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2.5 }}>
        {cart.length === 0 ? (
          <Stack alignItems="center" justifyContent="center" sx={{ height: '100%', textAlign: 'center', py: 8 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: '#181e2e',
                border: '1px solid #232a3b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2,
              }}
            >
              <ShoppingCartIcon sx={{ color: '#6b7280', fontSize: 30 }} />
            </Box>
            <Typography sx={{ fontWeight: 800, color: '#ffffff', mb: 0.5, fontSize: 16 }}>
              Your Cart is Empty
            </Typography>
            <Typography variant="body2" sx={{ color: '#9ca3af', mb: 3, maxWidth: 220 }}>
              Browse our official manga and manhwa catalog to add titles.
            </Typography>
            <Button
              variant="contained"
              onClick={() => setIsCartOpen(false)}
              sx={{ bgcolor: '#1a9fff', color: '#ffffff', fontWeight: 700 }}
            >
              Explore Titles
            </Button>
          </Stack>
        ) : (
          <Stack spacing={2}>
            {cart.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: 'flex',
                  gap: 1.8,
                  p: 1.5,
                  borderRadius: 1,
                  bgcolor: '#161c2b',
                  border: '1px solid #232a3b',
                  transition: 'border-color 0.15s',
                  '&:hover': { borderColor: '#2d374d' },
                }}
              >
                {/* Thumbnail */}
                <Box
                  component="img"
                  src={item.cover}
                  alt={item.title}
                  onClick={() => {
                    navigate(`/manga/${item.id}`)
                    setIsCartOpen(false)
                  }}
                  sx={{
                    width: 54,
                    height: 76,
                    objectFit: 'cover',
                    borderRadius: 0.5,
                    bgcolor: '#0b0e14',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                />

                {/* Info */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    onClick={() => {
                      navigate(`/manga/${item.id}`)
                      setIsCartOpen(false)
                    }}
                    sx={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: '#ffffff',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      '&:hover': { color: '#1a9fff' },
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography variant="caption" sx={{ color: '#1a9fff', fontWeight: 700, display: 'block', mb: 1 }}>
                    {formatPrice(item.price)}
                  </Typography>

                  {/* Quantity & Delete */}
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        bgcolor: '#0f131c',
                        border: '1px solid #232a3b',
                        borderRadius: 0.5,
                        px: 0.5,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, -1)}
                        sx={{ p: 0.3, color: '#9ca3af' }}
                      >
                        <RemoveIcon sx={{ fontSize: 13 }} />
                      </IconButton>
                      <Typography sx={{ px: 1, fontSize: 12, fontWeight: 700 }}>
                        {item.quantity || 1}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, 1)}
                        sx={{ p: 0.3, color: '#9ca3af' }}
                      >
                        <AddIcon sx={{ fontSize: 13 }} />
                      </IconButton>
                    </Stack>

                    <IconButton
                      size="small"
                      onClick={() => removeFromCart(item.id)}
                      sx={{ color: '#ef4444', p: 0.5, '&:hover': { bgcolor: '#261418' } }}
                    >
                      <DeleteOutlineIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Stack>
                </Box>
              </Box>
            ))}
          </Stack>
        )}
      </Box>

      {/* Checkout Footer */}
      {cart.length > 0 && (
        <Box sx={{ p: 2.5, bgcolor: '#0f131c', borderTop: '1px solid #1e2433' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
            <Typography variant="body2" sx={{ color: '#9ca3af' }}>
              Subtotal:
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: 20, color: '#ffffff' }}>
              {formatPrice(cartTotal)}
            </Typography>
          </Stack>

          <Button
            variant="contained"
            fullWidth
            endIcon={<ArrowForwardIcon />}
            onClick={handleCheckout}
            sx={{
              bgcolor: '#1a9fff',
              color: '#ffffff',
              fontWeight: 800,
              py: 1.2,
              fontSize: 14,
              '&:hover': { bgcolor: '#1583d4' },
            }}
          >
            Checkout ({cartCount} Items)
          </Button>
        </Box>
      )}
    </Drawer>
  )
}
