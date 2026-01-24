'use client'

import { Box, Container, Typography, IconButton, Stack } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook'
import InstagramIcon from '@mui/icons-material/Instagram'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'

export default function Footer() {
  return (
    <Box sx={{ py: 6, backgroundColor: '#212121', color: '#fff' }}>
      <Container>
        {/* Логотип і назва */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center' }}>
          SalonBeauty
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
          mb={4}
        >
          {/* Контакти */}
          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography>
              <LocationOnIcon sx={{ fontSize: 18, verticalAlign: 'middle', mr: 0.5 }} />
              вул. Шевченка, 12, Київ
            </Typography>
            <Typography>
              <LocalPhoneIcon sx={{ fontSize: 18, verticalAlign: 'middle', mr: 0.5 }} />
              +380 99 123 45 67
            </Typography>
            <Typography>
              <EmailIcon sx={{ fontSize: 18, verticalAlign: 'middle', mr: 0.5 }} />
              info@salonbeauty.ua
            </Typography>
          </Box>

          {/* Соцмережі */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography mb={1}>Ми в соцмережах:</Typography>
            <Stack direction="row" spacing={1} justifyContent="center">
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
            </Stack>
          </Box>
        </Stack>

        {/* Права */}
        <Typography variant="body2" align="center" sx={{ borderTop: '1px solid #444', pt: 2, mt: 2 }}>
          © {new Date().getFullYear()} SalonBeauty. Всі права захищені.
        </Typography>
      </Container>
    </Box>
  )
}
