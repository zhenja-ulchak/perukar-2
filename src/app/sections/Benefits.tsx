

import { Container, Typography, Box, SvgIconTypeMap } from '@mui/material'
import Grid from '@mui/material/Grid'
import { OverridableComponent } from '@mui/material/OverridableComponent'



type Benefit = {
  icon: OverridableComponent<SvgIconTypeMap<{}, "svg">>
  iconProps?: any
  title: string
  description: string
}

type  BenefitProps = {
  benefits: Benefit[]
  benefits2: Benefit[]
}

export default function Benefits({ benefits, benefits2 }: BenefitProps) {
  return (
    <>

      <Typography variant="h4" align="center" mb={6} mt={8} id = "benefits">
        Чому саме ми
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {benefits.map((item, index) => (
          //@ts-ignore
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box
              sx={{
                p: 4,
                textAlign: 'center',
                borderRadius: 3,
                boxShadow: 3,
                minHeight: 220,
                width: '100%', // замінює minWidth
                transition: 'transform 0.3s',
                '&:hover': { transform: 'translateY(-10px)' },
              }}
            >
              <Box sx={{ mb: 2 }}> <item.icon {...item.iconProps} /></Box>
              <Typography variant="h6" gutterBottom>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                {item.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4} justifyContent="center" mt={2}>
        {benefits2.map((item, index) => (
          //@ts-ignore
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box
              sx={{
                p: 4,
                textAlign: 'center',
                borderRadius: 3,
                boxShadow: 3,
                minHeight: 220,
                width: '100%',
                transition: 'transform 0.3s',
                '&:hover': { transform: 'translateY(-10px)' },
              }}
            >
              <Box sx={{ mb: 2 }}> <item.icon {...item.iconProps} /></Box>
              <Typography variant="h6" gutterBottom>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                {item.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

    </>
  )
}
