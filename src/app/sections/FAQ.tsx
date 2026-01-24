'use client'

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Container,
  Typography,
  Box,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

const faqItems = [
  { question: 'Скільки часу займає чоловіча стрижка?', answer: 'Приблизно 20–30 хвилин, залежно від складності стилю.' },
  { question: 'Скільки часу займає жіноча стрижка?', answer: 'Зазвичай 40–60 хвилин, враховуючи консультацію та укладку.' },
  { question: 'Чи потрібна попередня запис?', answer: 'Рекомендуємо записатися заздалегідь, особливо у вихідні дні.' },
  { question: 'Чи можна зробити дитячу стрижку?', answer: 'Так, ми працюємо з дітьми будь-якого віку у дружній атмосфері.' },
  { question: 'Чи можна поєднати стрижку з фарбуванням?', answer: 'Так, ми пропонуємо комбіновані послуги: стрижка + фарбування.' },
  { question: 'Чи використовуються професійні засоби для волосся?', answer: 'Так, ми використовуємо тільки сертифіковані та безпечні засоби.' },
  { question: 'Чи можна зробити стрижку без укладки?', answer: 'Звичайно, можна замовити лише стрижку без додаткової укладки.' },
  { question: 'Які стилі стрижок ви пропонуєте?', answer: 'Ми робимо класичні, модні та індивідуальні стрижки під ваш образ.' },
  { question: 'Чи можна отримати консультацію щодо догляду за волоссям?', answer: 'Так, наші майстри дадуть рекомендації по догляду та засобам.' },
  { question: 'Чи потрібен спеціальний догляд після фарбування?', answer: 'Так, ми рекомендуємо спеціальні маски та засоби для збереження кольору.' },
]

export default function FAQ() {
  return (
    <Container sx={{ py: 10 }}  id="faq">
      <Typography variant="h4" align="center" mb={6} sx={{ fontWeight: 700 }}>
        Питання та відповіді
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {faqItems.map((item, index) => (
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
