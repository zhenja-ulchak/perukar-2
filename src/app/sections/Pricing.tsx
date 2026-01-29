import { Box, Typography, Grid, Paper, Container } from '@mui/material'

type PricingOption = {
  title: string
  price: string
  description: string
}

type PricingContent = {
  backgroundImage: string
  options: PricingOption[]
}

type PricingProps = {
  content: PricingContent
}

export default function Pricing({ content }: PricingProps) {
  return (
    <Container
      sx={{ py: { xs: 15, sm: 15, md: 10, lg: 12, xl: 14 } }}
    >
      <Typography
        variant="h5"
        sx={{ fontSize: { xs: '3rem', sm: '3rem', md: '4rem', lg: '4rem', xl: '5rem' },
          textAlign: 'center',
        mb: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 }
        }}
      >
        Ціни на послуги
      </Typography>

      <Box
        id="pricing"
        sx={{

          py: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 },
          // backgroundImage: content.backgroundImage,
          // backgroundSize: 'cover',
          // backgroundPosition: 'center',
         
        }}
      >
        <Grid container spacing={{ xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }} justifyContent="center">
          {content.options.map((option, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 3 }} key={index}>

              <Paper
                sx={{
                  p: { xs: 2, sm: 3, md: 4, lg: 5, xl: 6 },
                  textAlign: 'center',
                  backgroundColor: "#343434d0",
                  borderRadius: 3,
                  boxShadow: 3,
                  minHeight: { xs: 180, sm: 200, md: 220, lg: 240, xl: 260 },
                  width: '100%',
                  // maxWidth: { xs: '100%' },
                  // minWidth: { xs: '100%' },
                  mx: 'auto',
                  transition: 'transform 0.3s',
                  '&:hover': { transform: 'translateY(-10px)' },
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ color: '#ffffff', fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.3rem', lg: '1.4rem', xl: '1.5rem' } }}
                >
                  {option.title}
                </Typography>
                <Typography
                  variant="h3"
                  my={2}
                  sx={{color: '#ffffff', fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem', lg: '2.5rem', xl: '2.8rem' } }}
                >
                  {option.price}
                </Typography>
                <Typography
                  mb={4}
                  sx={{color: '#ffffff', fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem', lg: '1.05rem', xl: '1.1rem' } }}
                >
                  {option.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  )
}
