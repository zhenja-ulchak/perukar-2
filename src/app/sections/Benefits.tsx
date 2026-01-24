'use client'

import { Container, Typography, Box } from '@mui/material'
import Grid from '@mui/material/Grid'
import ContentCutIcon from '@mui/icons-material/ContentCut'
import SpaIcon from '@mui/icons-material/Spa'
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople'
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import LocalFloristIcon from '@mui/icons-material/LocalFlorist'

const benefits = [
  { icon: <ContentCutIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Стрижки', description: 'Модні та класичні стрижки для будь-якого стилю.' },
  { icon: <SpaIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Догляд за волоссям', description: 'Живлення та відновлення волосся професійними засобами.' },
  { icon: <EmojiPeopleIcon sx={{ fontSize: 60, color: '#d32f2f' }} />, title: 'Індивідуальний підхід', description: 'Професіонали підберуть ідеальний стиль саме для вас.' },
]

const benefits2 = [
  { icon: <FaceRetouchingNaturalIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Фарбування', description: 'Яскраві та натуральні кольори для будь-якого типу волосся.' },
  { icon: <SupportAgentIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Консультації', description: 'Допомога у виборі стрижки та догляду за волоссям.' },
  { icon: <LocalFloristIcon sx={{ fontSize: 80, color: '#d32f2f' }} />, title: 'Стиль & краса', description: 'Завжди свіжі ідеї для вашого образу.' },
]

export default function Benefits() {
  return (
    <Container maxWidth="lg" id="benefits">
      <Typography variant="h4" align="center" mb={6} mt={8}>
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
              <Box sx={{ mb: 2 }}>{item.icon}</Box>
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
              <Box sx={{ mb: 2 }}>{item.icon}</Box>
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
    </Container>
  )
}
