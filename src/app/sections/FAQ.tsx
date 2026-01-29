import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Container,
  Typography,
  Box,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

type FAQItem = {
  question: string
  answer: string
}

type FAQContent = {
  title: string
  items: FAQItem[]
}

type FAQProps = {
  content: FAQContent
}

export default function FAQ({ content }: FAQProps) {
  return (
    <Container sx={{ py: 10 }} id="faq">
      <Typography  sx={{ fontWeight: 700,  fontSize: { xs: '3rem', sm: '3rem', md: '4rem', lg: '4rem', xl: '5rem' },
          textAlign: 'center',
        mb: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 } }}>
        {content.title}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {content.items.map((item, index) => (
          <Accordion
            key={index}
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              transition: 'all 0.3s',
              '&:hover': { boxShadow: 6, transform: 'scale(1.02)' },
              overflow: 'hidden',
              bgcolor: 'background.paper',
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ fontSize: 30 }} />}
              sx={{
                minHeight: 70,
                '& .MuiAccordionSummary-content': {
                  alignItems: 'center',
                },
                px: 3,
                py: 2,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {item.question}
              </Typography>
            </AccordionSummary>

            <AccordionDetails sx={{ px: 3, py: 2 }}>
              <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                {item.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  )
}
