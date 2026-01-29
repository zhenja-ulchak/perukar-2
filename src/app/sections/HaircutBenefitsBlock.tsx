import { Box, Container, Grid, Typography } from '@mui/material';

export default function HaircutBenefitsBlock() {
  return (
    <Box
      sx={{
        width: '100%',
        height: { xs: 450, sm: 380, md: 500, lg: 650, xl: 700 },
        py: { xs: 4, sm: 5, md: 6, lg: 8, xl: 10 },
        position: 'relative',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        mt: { xs: 6, sm: 8, md: 10, lg: 12, xl: 14 },
      }}
    >
      {/* overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 1,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
        }}
      >
        <Grid
          container
          height="100%"
          alignItems="center"
          spacing={{ xs: 2, sm: 3, md: 4, lg: 5, xl: 6 }}
        >
          {/* LEFT — video */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <Box
              sx={{
                width: '100%',
                height: { xs: 180, sm: 220, md: 300, lg: 350, xl: 400 },
                borderRadius: '12px',
                overflow: 'hidden',
                border: '3px solid #fafafa',
                boxShadow: '0 20px 40px rgba(0,0,0,0.7)',
              }}
            >
              <video
                src="/hair-cutting.mp4" // 👉 відео з папки public
                autoPlay
                muted
                loop
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </Box>
          </Grid>

          {/* RIGHT — text */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <Typography
              variant="h3"
              fontWeight={900}
              gutterBottom
              sx={{
                fontSize: { xs: '1.6rem', sm: '1.8rem', md: '2rem', lg: '2.2rem', xl: '2.5rem' },
                mb: { xs: 1, sm: 2, md: 3 },
              }}
            >
              Користь регулярної стрижки
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem', lg: '1.15rem', xl: '1.2rem' },
              }}
            >
              Регулярна стрижка підтримує здоров’я волосся, стимулює його ріст
              та допомагає зберігати акуратну форму. Доглянутий вигляд — це
              впевненість, стиль і перше враження, яке працює на тебе.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
