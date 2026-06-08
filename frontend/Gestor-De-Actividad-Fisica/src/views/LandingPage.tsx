import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EventCard from '../components/EventCard'
import PageHeader from '../components/PageHeader'
import type { SportEvent } from '../types'
import { Link as RouterLink } from 'react-router-dom'
import './LandingPage.css'


const featuredEvents: SportEvent[] = [
  {
    id: 1,
    name: 'Entrenamiento funcional',
    description: 'Sesión grupal para mejorar fuerza, coordinación y energía general.',
    date: 'Sábado, 14 de junio',
    capacity: 24,
    place: { id: 1, name: 'Sala principal' },
  },
  {
    id: 2,
    name: 'Reto cardio 5K',
    description: 'Actividad enfocada en resistencia con registro de marcas personales.',
    date: 'Miércoles, 18 de junio',
    capacity: 30,
    place: { id: 2, name: 'Zona exterior' },
  },
  {
    id: 3,
    name: 'Workshop de movilidad',
    description: 'Clase orientada a prevenir lesiones y mejorar amplitud de movimiento.',
    date: 'Viernes, 20 de junio',
    capacity: 18,
    place: { id: 3, name: 'Sala de clases' },
  },
]

export default function LandingPage() {
  return (
    <Box className="landing-page">
      <Navbar />
      <Box component="main" className="landing-page__main">
        <Container maxWidth="lg" className="landing-page__container">
          <Box className="landing-page__hero">
            <Box className="landing-page__hero-glow landing-page__hero-glow--bottom" />
            <Box className="landing-page__hero-glow landing-page__hero-glow--top" />
          
          </Box>

          <Box className="landing-page__section">
            <PageHeader
              component="h2"
              title="Eventos destacados"
              subtitle="Una vista pública de ejemplo con eventos próximos para reforzar la percepción de actividad y comunidad."
            />
            <Grid container spacing={3}>
              {featuredEvents.map((event) => (
                <Grid key={event.id} size={{ xs: 12, md: 4 }}>
                  <EventCard event={event} />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box className="landing-page__cta">
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                Empieza en menos de un minuto
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Accede a tu cuenta o crea una nueva para entrar al panel privado.
              </Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button component={RouterLink} to="/login" variant="outlined">
                Login
              </Button>
              <Button component={RouterLink} to="/register" variant="contained">
                Register
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>
      <Footer />
    </Box>
  )
}