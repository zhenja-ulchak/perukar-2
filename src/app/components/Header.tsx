'use client'

import { useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
  IconButton,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import MenuIcon from '@mui/icons-material/Menu'
import LightModeIcon from '@mui/icons-material/LightMode'

export default function Header({ toggleTheme }: { toggleTheme?: () => void }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const menuItems = [
    { text: 'Послуги', href: '#benefits' },
    { text: 'Ціни', href: '#pricing' },
    { text: 'FAQ', href: '#faq' },
    { text: 'Контакти', href: '#contact' },
  ]

  return (
    <>
      <AppBar position="sticky" sx={{ px: 2 }}>
        <Toolbar sx={{ position: 'relative', minHeight: 70, flexWrap: 'wrap' }}>
          {/* Логотип */}
          <Typography variant="h6" sx={{ fontWeight: 700, mr: 2 }}>
            SalonBeauty
          </Typography>

          {/* Меню по центру - десктоп */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              gap: 3,
            }}
          >
            {menuItems.map((item) => (
              <Button key={item.text} color="inherit" href={item.href}>
                {item.text}
              </Button>
            ))}
          </Box>

          {/* Бургер-меню для мобільних */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto' }}
            aria-label="menu"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon sx={{ color: '#fff' }} />
          </IconButton>

          {/* Контакти та соцмережі */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ ml: { xs: 0, md: 'auto' }, mt: { xs: 1, md: 0 } }}
          >
            <IconButton onClick={toggleTheme} sx={{ color: '#fff' }}>
              <LightModeIcon />
            </IconButton>

            <IconButton
              aria-label="Facebook"
              href="https://facebook.com"
              target="_blank"
              sx={{ color: '#fff' }}
            >
              <FacebookIcon />
            </IconButton>
            <IconButton
              aria-label="Instagram"
              href="https://instagram.com"
              target="_blank"
              sx={{ color: '#fff' }}
            >
              <InstagramIcon />
            </IconButton>
            <IconButton
              aria-label="WhatsApp"
              href="https://wa.me/380991234567"
              target="_blank"
              sx={{ color: '#fff' }}
            >
              <WhatsAppIcon />
            </IconButton>

            <Button
              color="inherit"
              href="tel:+380991234567"
              startIcon={<LocalPhoneIcon />}
              sx={{ textTransform: 'none', display: { xs: 'none', sm: 'flex' } }}
            >
              +38 099 123 45 67
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Drawer для мобільного меню */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={() => setDrawerOpen(false)}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton component="a" href={item.href}>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}
