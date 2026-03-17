import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import PersonIcon from '@mui/icons-material/Person'
import SettingsIcon from '@mui/icons-material/Settings'
import { NavLink, Outlet } from 'react-router-dom'
import { useMemo, useState } from 'react'

import { BrandMark } from './BrandMark'

const drawerWidth = 280

function NavItem({ to, icon, title, subtitle, onNavigate }) {
  return (
    <ListItemButton
      component={NavLink}
      to={to}
      onClick={onNavigate}
      sx={{
        borderRadius: 2,
        mx: 1,
        my: 0.5,
        '&.active': {
          bgcolor: 'rgba(0,240,255,0.14)',
          border: '1px solid rgba(0,240,255,0.22)',
        },
      }}
    >
      <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
      <ListItemText
        primary={title}
        secondary={subtitle}
        primaryTypographyProps={{ fontWeight: 850 }}
        secondaryTypographyProps={{ noWrap: true }}
      />
    </ListItemButton>
  )
}

export function AppShell() {
  const isDesktop = useMediaQuery((t) => t.breakpoints.up('md'))
  const [mobileOpen, setMobileOpen] = useState(false)

  const drawer = useMemo(
    () => (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ px: 2, py: 2 }}>
          <BrandMark />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 950, letterSpacing: -0.4 }}>MangaStore</Typography>
            <Typography variant="caption" color="text.secondary">
              energetic · fun · abstract
            </Typography>
          </Box>
        </Stack>
        <Divider sx={{ opacity: 0.2 }} />

        <Box sx={{ p: 1, flex: 1 }}>
          <List disablePadding>
            <NavItem
              to="/"
              icon={<AutoStoriesIcon />}
              title="Catalog"
              subtitle="Manage your mangas"
              onNavigate={() => setMobileOpen(false)}
            />
            <NavItem
              to="/profile"
              icon={<PersonIcon />}
              title="Profile"
              subtitle="Your identity & bio"
              onNavigate={() => setMobileOpen(false)}
            />
            <NavItem
              to="/settings"
              icon={<SettingsIcon />}
              title="Settings"
              subtitle="Theme and preferences"
              onNavigate={() => setMobileOpen(false)}
            />
          </List>
        </Box>

        <Box
          sx={{
            px: 2,
            pb: 2,
            pt: 1,
            color: 'text.secondary',
            opacity: 0.9,
          }}
        >
          <Typography variant="caption">API: `localhost:8080`</Typography>
        </Box>
      </Box>
    ),
    [],
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'rgba(10, 14, 26, 0.55)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          color: 'common.white',
          zIndex: (t) => t.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ gap: 1 }}>
          {!isDesktop ? (
            <IconButton color="inherit" onClick={() => setMobileOpen((v) => !v)} edge="start">
              <MenuIcon />
            </IconButton>
          ) : null}

          <Stack direction="row" spacing={1} alignItems="center" sx={{ flex: 1 }}>
            <BrandMark />
            <Typography sx={{ fontWeight: 950, letterSpacing: -0.4 }}>MangaStore</Typography>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        <Drawer
          variant={isDesktop ? 'permanent' : 'temporary'}
          open={isDesktop ? true : mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              borderRight: '1px solid rgba(255,255,255,0.08)',
              bgcolor: 'rgba(12, 16, 30, 0.55)',
              backdropFilter: 'blur(14px)',
              color: 'common.white',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          pt: 8,
          color: 'common.white',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}

