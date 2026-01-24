'use client'

import { Box, Card, CardMedia, Typography, Container } from '@mui/material'
import Masonry from '@mui/lab/Masonry'

const images = [
  { src: '2.jpg', height: 500 },
  { src: '5.jpg', height: 500 },
  { src: '4.jpg', height: 500 },
  { src: '7.jpg', height: 500 },
]

const images2 = [
  { src: '9.jpg', height: 500 },
  { src: '11.jpg', height: 500 },
]

const images3 = [
  { src: '5.jpg', height: 500 },
  { src: '7.jpg', height: 500 },
  { src: '12.jpg', height: 500 },
  { src: '10.jpg', height: 500 },
  { src: '8.jpg', height: 500 },
  { src: '9.jpg', height: 500 },
]

const images4 = [
  { src: '5.jpg', height: 500 },
  { src: '7.jpg', height: 500 },
  { src: '12.jpg', height: 500 },
  { src: '10.jpg', height: 500 },
  { src: '8.jpg', height: 500 },
  { src: '9.jpg', height: 500 },
  { src: '11.jpg', height: 500 },
]

export default function PortfolioMasonry() {
  const renderMasonry = (imgs: typeof images, columns: { xs: number; sm?: number; md?: number }) => (
    <Masonry columns={columns} spacing={{ xs: 1, sm: 2, md: 2 }}>
      {imgs.map((img, i) => (
        <Card
          key={i}
          sx={{
            transition: 'transform 0.3s, box-shadow 0.3s',
            '&:hover': { transform: 'scale(1.05)', boxShadow: 6 },
          }}
        >
          <CardMedia
            component="img"
            image={img.src}
            alt={`Проект ${i + 1}`}
            sx={{
              width: '100%',
              height: { xs: 'auto', sm: img.height, md: img.height },
              objectFit: 'cover',
            }}
          />
        </Card>
      ))}
    </Masonry>
  )

  return (
    <Container sx={{ py: 10 }}>
      <Typography variant="h4" align="center" mb={6}>
        Портфоліо
      </Typography>

      {renderMasonry(images, { xs: 1, sm: 2, md: 4 })}
      <Box sx={{ my: 2 }} />
      {renderMasonry(images2, { xs: 1, sm: 2, md: 2 })}
      <Box sx={{ my: 2 }} />
      {renderMasonry(images3, { xs: 1, sm: 2, md: 3 })}
      <Box sx={{ my: 2 }} />
      {renderMasonry(images4, { xs: 1, sm: 2, md: 4 })}
    </Container>
  )
}
