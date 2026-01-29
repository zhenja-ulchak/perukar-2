
import { Box, Container, Typography, Stack, Button } from '@mui/material'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import EmailIcon from '@mui/icons-material/Email'

type CTAContent = {
  title: string
  salonName: string
  address: string
  phone: {
    label: string
    href: string
  }
  email: string
  mapUrl: string
}

type CTAProps = {
  content: CTAContent
}

export default function CTA({ content }: CTAProps) {
  return (
 <Container sx={{ py: 10 }}>

    <Box
      id="contact"
      sx={{
        py: { xs: 6, md: 12 },
        color: 'text.primary',
      }}
    >
      <Typography sx={{ fontSize: { xs: '3rem', sm: '3rem', md: '4rem', lg: '4rem', xl: '5rem' },
          textAlign: 'center',
        mb: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 } }}>
        {content.title}
      </Typography>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 6 }}
        justifyContent="center"
        alignItems={{ xs: 'center', md: 'flex-start' }}
      >
        {/* Інформація про салон */}
        <Box sx={{ width: { xs: '100%', md: 'auto' }, maxWidth: 600, textAlign: { xs: 'center', md: 'center' } }}>
          <Typography variant="h5" mb={2}>
            {content.salonName}
          </Typography>

          <Stack spacing={3} sx={{ margin: '30px' }}>
            <Typography variant="h5">
              <LocationOnIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              {content.address}
            </Typography>

            <Typography variant="h5">
              <LocalPhoneIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              <Button
                href={content.phone.href}
                sx={{ textTransform: 'none', color: 'inherit', p: 0, fontSize: '22px' }}
              >
                {content.phone.label}
              </Button>
            </Typography>

            <Typography variant="h5">
              <EmailIcon sx={{ verticalAlign: 'middle', mr: 0.5 }} />
              {content.email}
            </Typography>
          </Stack>
        </Box>

        {/* Карта */}
        <Box
          sx={{
            flex: 1,
            width: '100%',
            height: 700,
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: 3,
            mt: { xs: 4, md: 0 },
          }}
        >
          <iframe
            src={content.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Box>
      </Stack>
    </Box>
    </Container>
  )
}
