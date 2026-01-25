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
        minHeight: '97vh',
        backgroundImage: `url(${content.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // display: 'flex',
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

      >

        <Box sx={{ 
          position: 'relative',
          zIndex: 2,
          
         
          alignItems: 'center',
          py: { xs: 4, md: 6 },
          gap: { xs: 4, md: 0 },}} >

          <Typography
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              textAlign: 'center',
              zIndex: 99999,           // по центру
               color: '#ffffff', // біло-сірий
              //  textShadow: '2px 2px 4px rgba(202, 202, 202, 0.86)', // тінь
            }}
            variant="h3"
            fontWeight={900}
            pt={10}
        

          >
            Створи свій ідеальний образ з нами
          </Typography>

                    <Typography
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              textAlign: 'center',
              zIndex: 99999,           // по центру
               color: '#ffffff', // біло-сірий
              //  textShadow: '2px 2px 4px rgba(202, 202, 202, 0.86)', // тінь
            }}
            variant="h5"
            fontWeight={900}
            pt={10}
            pb={30}

          >
            Професійні стрижки, фарбування та догляд за волоссям від досвідчених майстрів. Зроби свій стиль неповторним та відчуй себе впевнено щодня.
          </Typography>
        </Box>


        <Box 
         sx={{
          position: 'relative',
          zIndex: 2,
           display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          py: { xs: 4, md: 6 },
          gap: { xs: 4, md: 0 },
        }}>

          {/* Лівий блок */}
          <Box
            sx={{
              transform: animate ? 'translateX(0)' : 'translateX(-100%)',
              opacity: animate ? 1 : 0,
              transition: 'transform 1s ease-out, opacity 1s ease-out',
              mt: { xs: 0, md: '-150px' },
              maxWidth: { xs: '100%', md: 700 },
              height: { xs: 250, sm: 300, md: 600 },
              textAlign: { xs: 'center', md: 'left' },
              borderRadius: '12px',
              border: '4px solid #fafafa', // темно-сіра обвідка
              boxShadow: '0 20px 40px rgba(199, 199, 199, 0.7)',
              padding: "100px",
              // hover ефект
              '&:hover': {
                transform: animate
                  ? 'translateX(0) translateY(-10px)' // піднімаємо на 10px вгору
                  : 'translateX(-100%) translateY(-10px)',
                border: '6px solid #ffffff', // товстіша обвідка
                boxShadow: '0 30px 60px rgba(199, 199, 199, 0.9)', // сильніша тінь
              },
            }}
          >
            <Typography variant="h3" fontWeight={900} gutterBottom mb={3}>
              {content.title}
            </Typography>

            <Typography variant="h6" fontWeight={700}>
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
              width: { xs: '100%', sm: 400, md: 700 },
              height: { xs: 250, sm: 300, md: 600 },
              '&:hover': {
                transform: animate
                  ? 'translateX(0) translateY(-10px)' // піднімаємо на 10px вгору
                  : 'translateX(-100%) translateY(-10px)',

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
                border: '4px solid #fafafa', // темно-сіра обвідка
                boxShadow: '0 20px 40px rgba(199, 199, 199, 0.7)', // велика темна тінь
              }} priority
            />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}