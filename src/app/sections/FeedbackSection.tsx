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
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #0f172a, #020617)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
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
                  background:
                    'linear-gradient(135deg, #6366f1, #22d3ee)',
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
                  background:
                    'linear-gradient(135deg, #ec4899, #f97316)',
                  position: 'absolute',
                  bottom: 40,
                  right: 40,
                  filter: 'blur(18px)',
                }}
              />

              <Typography
                variant="h4"
                sx={{ color: '#fff', position: 'relative', zIndex: 1 }}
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
                background: '#020617',
              }}
            >
              <Typography variant="h5" mb={3} color="white">
                Форма зворотного звʼязку
              </Typography>

              <Box component="form" display="flex" flexDirection="column" gap={2}>
                <TextField
                  label="Імʼя"
                  variant="outlined"
                  fullWidth
                  InputLabelProps={{ style: { color: '#c7d2fe' } }}
                />

                <TextField
                  label="Email"
                  type="email"
                  variant="outlined"
                  fullWidth
                  InputLabelProps={{ style: { color: '#c7d2fe' } }}
                />

                <TextField
                  label="Повідомлення"
                  multiline
                  rows={4}
                  variant="outlined"
                  fullWidth
                  InputLabelProps={{ style: { color: '#c7d2fe' } }}
                />

                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    mt: 2,
                    background:
                      'linear-gradient(135deg, #6366f1, #22d3ee)',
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
