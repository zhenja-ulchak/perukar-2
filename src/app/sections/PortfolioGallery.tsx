'use client'

import React from 'react'
import { Box, Card, Typography, Container } from '@mui/material'
import Masonry from '@mui/lab/Masonry'
import Image from 'next/image'

type ImageItem = {
  src: string
  height: number
}

type Section = {
  columns: { xs: number; sm?: number; md?: number }
  images: ImageItem[]
}

type PortfolioContent = {
  title: string
  sections: Section[]
}

type PortfolioProps = {
  content: PortfolioContent
}

// Masonry memo — залишили як було
const RenderMasonry = React.memo(
  ({ imgs, columns }: { imgs: ImageItem[]; columns: Section['columns'] }) => (
    <Masonry columns={columns} spacing={{ xs: 1, sm: 2, md: 2 }}>
      {imgs.map((img) => (
        <Card
          key={img.src}
          sx={{
            transition: 'transform 0.3s, box-shadow 0.3s',
            '&:hover': { transform: 'scale(1.05)', boxShadow: 6 },
          }}
        >
          <Box sx={{ position: 'relative', width: '100%', height: img.height }}>
            <Image
              src={img.src}
              alt={img.src}
              fill
              style={{ objectFit: 'cover' }}
              priority={false}
            />
          </Box>
        </Card>
      ))}
    </Masonry>
  )
)

export default function PortfolioMasonry({ content }: PortfolioProps) {
  return (
    // <Container sx={{ py: 10 }}>
<>
      <Typography sx={{ fontSize: { xs: '3rem', sm: '3rem', md: '4rem', lg: '4rem', xl: '5rem' },
          textAlign: 'center',
          mt: { xs: 4, sm: 5, md: 6, lg: 8, xl: 10 },
        mb: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 }}}>
        {content.title}
      </Typography>

      {content.sections.map((section, index) => (
        <React.Fragment key={index}>
          <RenderMasonry imgs={section.images} columns={section.columns} />
          {index < content.sections.length - 1 && <Box sx={{ my: 2 }} />}
        </React.Fragment>
      ))}
</>
    // </Container>
  )
}
