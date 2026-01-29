import { Container, Typography, Box, SvgIconTypeMap } from '@mui/material'
import Grid from '@mui/material/Grid'
import { OverridableComponent } from '@mui/material/OverridableComponent'

type Benefit = {
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">>
  iconProps?: any
  title: string
  description: string
}

type BenefitProps = {
  benefits: Benefit[]
  benefits2: Benefit[]
}

export default function Benefits({ benefits, benefits2 }: BenefitProps) {
  return (
    <>
      <Typography
        variant="h4"
        align="center"
       
        mt={{ xs: 4, sm: 5, md: 6, lg: 8, xl: 10 }}
        id="benefits"
        sx={{
         fontSize: { xs: '3rem', sm: '3rem', md: '4rem', lg: '4rem', xl: '5rem' },
          textAlign: 'center',
        mb: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 }
        }}
      >
        Чому саме ми
      </Typography>

      <Grid container spacing={{ xs: 2, sm: 3, md: 4, lg: 4, xl: 5 }} justifyContent="center">
        {benefits.map((item, index) => (
          //@ts-ignore
          <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 4, xl: 3 }} key={index}>
            <Box
              sx={{
                p: { xs: 2, sm: 3, md: 4, lg: 4, xl: 5 },
                textAlign: 'center',
                borderRadius: 3,
                border: '2px solid transparent',
                boxShadow: 3,
                minHeight: { xs: 180, sm: 200, md: 220, lg: 240, xl: 260 },
                width: '100%',
                transition: 'all 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  border: '2px solid #ffffff', // світлий бордер при hover
                  boxShadow: '0 25px 50px rgba(0,0,0,0.9)', // сильніша тінь
                },
              }}
            >
              <Box sx={{ mb: { xs: 1, sm: 2, md: 2 } }}>
                <item.icon {...item.iconProps} fontSize="large" />
              </Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem', lg: '1.25rem', xl: '1.3rem' },
                }}
              >
                {item.title}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  wordBreak: 'break-word',
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem', lg: '1.05rem', xl: '1.1rem' },
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Grid
        container
        spacing={{ xs: 2, sm: 3, md: 4, lg: 4, xl: 5 }}
        justifyContent="center"
        mt={{ xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }}
      >
        {benefits2.map((item, index) => (
          //@ts-ignore
          <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 4, xl: 3 }} key={index}>
            <Box
              sx={{
                p: { xs: 2, sm: 3, md: 4, lg: 4, xl: 5 },
                textAlign: 'center',
                borderRadius: 3,
                border: '2px solid transparent',
                boxShadow: 3,
                minHeight: { xs: 180, sm: 200, md: 220, lg: 240, xl: 260 },
                width: '100%',
                transition: 'all 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  border: '2px solid #ffffff',
                  boxShadow: '0 25px 50px rgba(0,0,0,0.9)',
                },
              }}
            >
              <Box sx={{ mb: { xs: 1, sm: 2, md: 2 } }}>
                <item.icon {...item.iconProps} fontSize="large" />
              </Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem', lg: '1.25rem', xl: '1.3rem' },
                }}
              >
                {item.title}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  wordBreak: 'break-word',
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem', lg: '1.05rem', xl: '1.1rem' },
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </>
  )
}
