'use client';

import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';

export default function FeedbackSection() {
  return (
    <Box
      sx={{
        minHeight: '40vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center', // центр по горизонталі
        backgroundImage: "url(/black.webp)",
        backgroundSize: 'cover',       // картинка покриває весь блок
        backgroundPosition: 'center',  // центр картинки
        backgroundRepeat: 'no-repeat',

      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={6}
          alignItems="center"
          justifyContent="center" // центр контенту
        >
          {/* LEFT — animation */}
          <Grid >
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              sx={{
                position: 'relative',
                height: 320,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {/* Circle 1 */}
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                sx={{
                  width: 180,
                  height: 180,
                  borderRadius: '50%',
                
                  position: 'absolute',
                  top: 40,
                  left: 60,
                  filter: 'blur(20px)',
                }}
              />

              {/* Circle 2 */}
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
                sx={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                
                  position: 'absolute',
                  bottom: 40,
                  right: 40,
                  filter: 'blur(18px)',
                }}
              />

              <Typography
                variant="h3"
                sx={{ color: 'text.primary', position: 'relative', zIndex: 1, textAlign: 'center' }}
              >
                Маєш питання?
                <br />
                Напиши нам 💬
              </Typography>
            </Box>
          </Grid>

          {/* RIGHT — form */}
          <Grid >
            <Paper
              elevation={10}
              sx={{
                p: 4,
                borderRadius: 3,
                width: 600, // фіксована ширина форми
                maxWidth: '100%', // для адаптивності на маленьких екранах
              }}
            >
              <Typography variant="h5" mb={3} textAlign="center">
                Форма зворотного звʼязку
              </Typography>

              <Box component="form" display="flex" flexDirection="column" gap={2}>
                <TextField
                  label="Імʼя"
                  variant="outlined"
                  fullWidth
                />

                <TextField
                  label="Email"
                  type="email"
                  variant="outlined"
                  fullWidth
                />

                <TextField
                  label="Повідомлення"
                  multiline
                  rows={4}
                  variant="outlined"
                  fullWidth
                />

                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    mt: 2,
                    alignSelf: 'center', // кнопка по центру
                  }}
                >
                  Надіслати
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
