'use client'

import { Box, Container, Typography, Stack, Button } from '@mui/material'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import EmailIcon from '@mui/icons-material/Email'

export default function CTA() {
  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 6, md: 12 }, // менші відступи для мобільних
        color: 'text.primary',
      }}
    >

      <Typography variant="h4" mb={6} align="center">
        Контакти
      </Typography>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 6 }} // менший відступ на мобільних
        justifyContent="center"
        alignItems={{ xs: 'center', md: 'flex-start' }} // центровано на мобільних
      >
        {/* Інформація про салон */}
        <Box sx={{ width: { xs: '100%', md: 'auto' }, maxWidth: 600, textAlign: { xs: 'center', md: 'center' } }}>
          <Typography variant="h5" mb={2}>
            SalonBeauty
          </Typography>

          <Stack spacing={3} sx={{margin: "30px"}}>
            <Typography variant="h5">
              <LocationOnIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              вул. Шевченка, 12, Київ
            </Typography>

            <Typography variant="h5">
              <LocalPhoneIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              <Button
                href="tel:+380991234567"
                sx={{ textTransform: 'none', color: 'inherit', p: 0 , fontSize: "22px"}}
              >
                +38 099 123 45 67
              </Button>
            </Typography>

            <Typography variant="h5">
              <EmailIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              info@salonbeauty.ua
            </Typography>
          </Stack>
        </Box>

        {/* Карта */}
        <Box
          sx={{
            flex: 1,
            width: '100%',
            height: 700, // фіксована висота
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: 3,
            mt: { xs: 4, md: 0 }, // відступ зверху на мобільних
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.123456789!2d30.5234!3d50.4501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce123456789%3A0x123456789abcdef!2sShevchenka%2012%2C%20Kyiv%2C%20Ukraine!5e0!3m2!1sen!2sua!4v1671234567890!5m2!1sen!2sua"
            width="100%"
            height="100%" // займає всю висоту Box
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Box>

      </Stack>

    </Box>
  )
}
