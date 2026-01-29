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
        minHeight: { xs: '94vh', sm: '90vh', md: '97vh', lg: '94vh', xl: '90vh' },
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

      <Container maxWidth="xl">
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            py: { xs: 2, sm: 3, md: 4, lg: 1, xl: 5 },
          }}
        >
          {/* Заголовок */}
          <Typography
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              fontSize: { xs: '1.5rem', sm: '1.8rem', md: '3rem', lg: '3.5rem', xl: '3rem' },
              fontWeight: 900,
              pt: { xs: 2 },
              color: '#ffffff',
            }}
          >
            Створи свій ідеальний образ з нами
          </Typography>

          {/* Опис */}
          <Typography
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem', lg: '1.4rem', xl: '1.4rem' },
              fontWeight: 700,
              pt: {xs: 2 },
              pb: { xs: 2 },
              color: '#ffffff',
            }}
          >
            Професійні стрижки, фарбування та догляд за волоссям від досвідчених майстрів.
            Зроби свій стиль неповторним та відчуй себе впевнено щодня.
          </Typography>
        </Box>

        {/* Блоки */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'column', md: 'row', lg: 'row', xl: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: { xs: 4, sm: 4, md: 2, lg: 4, xl: 6 },
            py: { xs: 4, sm: 4, md: 2, lg: 2, xl: 4 },
          }}
        >
          {/* Лівий блок */}
          {/* <Box
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(-100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              mt: { xs: 0, sm: 0, md: '0px', lg: '0px', xl: '0px' },
              maxWidth: { xs: '100%', sm: 500, md: 500, lg: 500, xl: 700 },
              width: '100%',
              height: { xs: 180, sm: 250, md: 350, lg: 350, xl: 400 },
              textAlign: { xs: 'center', md: 'left', lg: 'left', xl: 'left' },
              borderRadius: '12px',
              border: '4px solid #fafafa',
              boxShadow: '0 20px 40px rgba(199, 199, 199, 0.7)',
              padding: { xs: '30px 15px', sm: '50px 20px', md: '40px', lg: '50px', xl: '70px' },
              '&:hover': {
                transform: animate
                  ? 'translateX(0) translateY(-10px)'
                  : 'translateX(-100%) translateY(-10px)',
                border: '6px solid #ffffff',
                boxShadow: '0 30px 60px rgba(199, 199, 199, 0.9)',
              },
            }}
          >
            <Typography
              variant="h4"
              sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2.5rem', lg: '2.8rem', xl: '3rem' } }}
              fontWeight={900}
              gutterBottom
              mb={3}
            >
              {content.title}
            </Typography>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1.1rem', lg: '1.2rem', xl: '1.3rem' } }}
              fontWeight={700}
            >
              {content.description}
            </Typography>
          </Box>

          {/* Правий блок */}
          {/* <Box
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              mt: { xs: 4, sm: 4, md: '50px', lg: '0px', xl: '0px' },
              position: 'relative',
              width: { xs: '100%', sm: 300, md: 300, lg: 400, xl: 400 },
              height: { xs: 180, sm: 250, md: 300, lg: 400, xl: 400 },
              '&:hover': {
                transform: animate
                  ? 'translateX(0) translateY(-10px)'
                  : 'translateX(100%) translateY(-10px)',
              },
            }}
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              style={{
                objectFit: 'cover',
                borderRadius: '12px',
                border: '4px solid #fafafa',
                boxShadow: '0 20px 40px rgba(199, 199, 199, 0.7)',
              }}
              priority
            />
          </Box>  */}
        </Box>
      </Container>
    </Box>
  )
}
