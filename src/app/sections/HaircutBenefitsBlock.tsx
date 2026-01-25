import { Box, Container, Grid, Typography } from '@mui/material';

export default function HaircutBenefitsBlock() {
  return (
    <Box
      sx={{
        width: '100%',
        height: '400px',
        position: 'relative',

        color: 'white',
        display: 'flex',
        alignItems: 'center',
        marginTop: "100px"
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
          spacing={4}
        >
          {/* LEFT — video */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                width: '100%',
                height: { xs: 200, md: 300 },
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
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h3" fontWeight={900} gutterBottom>
              Користь регулярної стрижки
            </Typography>

            <Typography variant="h6">
              Регулярна стрижка підтримує здоров’я волосся, стимулює його ріст
              та допомагає зберігати акуратну форму. Доглянутий вигляд —
              це впевненість, стиль і перше враження, яке працює на тебе.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
