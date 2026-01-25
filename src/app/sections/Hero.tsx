'use client'

import { Box, Container, Typography } from '@mui/material'
import Image from 'next/image'
import { useEffect, useState } from 'react'



type HeroContent = {
  title: string
  description: string
  backgroundImage: string
  image: {
    src: string
    alt: string
  }
}

type HeroProps = {
  content: HeroContent
}


export default function Hero({ content }: HeroProps) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${content.backgroundImage})`,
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
          inset: 0,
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
        {/* Лівий блок */}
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
            {content.title}
          </Typography>

          <Typography variant="h6">
            {content.description}
          </Typography>
        </Box>

        {/* Правий блок */}
        <Box
          sx={{
            transform: animate ? 'translateX(0)' : 'translateX(100%)',
            opacity: animate ? 1 : 0,
            transition: 'transform 1s ease-out, opacity 1s ease-out',
            mt: { xs: 4, md: '150px' },
            position: 'relative',
            width: { xs: '100%', sm: 400, md: 800 },
            height: { xs: 250, sm: 300, md: 600 },
          }}
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            style={{ objectFit: 'cover', borderRadius: '12px' }}
            priority
          />
        </Box>
      </Container>
    </Box>
  )
}