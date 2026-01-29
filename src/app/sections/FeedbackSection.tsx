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
        minHeight: { xs: '60vh', sm: '55vh', md: '50vh', lg: '50vh', xl: '50vh' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: "url(/black.webp)",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        py: { xs: 6, sm: 8, md: 10, lg: 10, xl: 12 },
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 4, sm: 5, md: 6, lg: 6, xl: 6 }}
          alignItems="center"
          justifyContent="center"
        >
          {/* LEFT — animation */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              sx={{
                position: 'relative',
                height: { xs: 250, sm: 280, md: 320, lg: 320, xl: 340 },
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
                  width: { xs: 120, sm: 150, md: 180, lg: 180, xl: 200 },
                  height: { xs: 120, sm: 150, md: 180, lg: 180, xl: 200 },
                  borderRadius: '50%',
                  position: 'absolute',
                  top: { xs: 20, sm: 30, md: 40, lg: 40, xl: 50 },
                  left: { xs: 20, sm: 40, md: 60, lg: 60, xl: 70 },
                  filter: 'blur(20px)',
                }}
              />

              {/* Circle 2 */}
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
                sx={{
                  width: { xs: 80, sm: 100, md: 120, lg: 120, xl: 140 },
                  height: { xs: 80, sm: 100, md: 120, lg: 120, xl: 140 },
                  borderRadius: '50%',
                  position: 'absolute',
                  bottom: { xs: 20, sm: 30, md: 40, lg: 40, xl: 50 },
                  right: { xs: 20, sm: 30, md: 40, lg: 40, xl: 50 },
                  filter: 'blur(18px)',
                }}
              />

              <Typography
                variant="h3"
                sx={{
                  color: '#ffffff',
                  position: 'relative',
                  fontWeight: 'bold',
                  zIndex: 1,
                  textAlign: 'center',
                  fontSize: { xs: '2.3rem', sm: '2.5rem', md: '3.8rem', lg: '4rem', xl: '4.2rem' },
                }}
              >
                Маєш питання?
                <br />
                Напиши нам 💬
              </Typography>
            </Box>
          </Grid>

          {/* RIGHT — form */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <Paper
              elevation={10}
              sx={{
                p: { xs: 3, sm: 4, md: 4, lg: 5, xl: 6 },
                borderRadius: 3,
                width: { xs: '100%', sm: 450, md: 600, lg: 600, xl: 650 },
                maxWidth: '100%',
                mx: 'auto',
              }}
            >
              <Typography
                variant="h5"
                mb={3}
                textAlign="center"
                sx={{ fontSize: { xs: '1.2rem', sm: '1.3rem', md: '1.5rem', lg: '1.6rem', xl: '1.7rem' } }}
              >
                Форма зворотного звʼязку
              </Typography>

              <Box component="form" display="flex" flexDirection="column" gap={2}>
                <TextField
                  label="Імʼя"
                  variant="outlined"
                  fullWidth
                  sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '1.05rem' } }}
                />

                <TextField
                  label="Email"
                  type="email"
                  variant="outlined"
                  fullWidth
                  sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '1.05rem' } }}
                />

                <TextField
                  label="Повідомлення"
                  multiline
                  rows={4}
                  variant="outlined"
                  fullWidth
                  sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}
                />

                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    mt: 2,
                    alignSelf: 'center',
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.05rem' },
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
