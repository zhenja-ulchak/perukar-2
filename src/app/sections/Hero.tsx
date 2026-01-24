'use client'

import { Box, Container, Typography } from '@mui/material'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: 'url(first.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        color: 'white',
      }}
    >
      {/* overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.63)',
          zIndex: 1,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          py: { xs: 4, md: 6 },
          gap: { xs: 4, md: 0 },
        }}
      >
        {/* Лівий блок тексту */}
        <Box
          sx={{
            transform: animate ? 'translateX(0)' : 'translateX(-100%)',
            opacity: animate ? 1 : 0,
            transition: 'transform 1s ease-out, opacity 1s ease-out',
            mt: { xs: 0, md: '-150px' },
            maxWidth: { xs: '100%', md: 600 },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography variant="h3" gutterBottom mb={3}>
            Професійні стрижки та укладки
          </Typography>
          <Typography variant="h6">
            Наші майстри підберуть ідеальний стиль саме для вас. Класичні та модні стрижки, фарбування та догляд за волоссям з використанням професійних засобів.
          </Typography>
        </Box>

        {/* Правий блок з картинкою */}
        <Box
          sx={{
            transform: animate ? 'translateX(0)' : 'translateX(100%)',
            opacity: animate ? 1 : 0,
            transition: 'transform 1s ease-out, opacity 1s ease-out',
            textAlign: 'center',
            mt: { xs: 4, md: '150px' },
            position: 'relative',
            width: { xs: '100%', sm: 400, md: 800 },
            height: { xs: 250, sm: 300, md: 600 },
          }}
        >
          <Image
            src="/5.jpg"
            alt="Haircut right"
            fill
            style={{ objectFit: 'cover', borderRadius: '12px' }}
            priority // перший екран завантажується одразу
          />
        </Box>
      </Container>
    </Box>
  )
}
