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
    <Container>
    <Box
      id="pricing"
      sx={{
        py: 10,
        backgroundImage: content.backgroundImage,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Grid container spacing={4} justifyContent="center">
        {content.options.map((option, index) => (
          <Grid >
            <Paper
              sx={{
                p: 4,
                textAlign: 'center',
                borderRadius: 3,
                boxShadow: 3,
                minHeight: { xs: 200, sm: 220 },
                width: '100%',
                maxWidth: 450,
                minWidth: 400,
                mx: 'auto',
              }}
            >
              <Typography variant="h5">{option.title}</Typography>
              <Typography variant="h3" my={2}>
                {option.price}
              </Typography>
              <Typography mb={4}>{option.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
    </Container>
  )
}
