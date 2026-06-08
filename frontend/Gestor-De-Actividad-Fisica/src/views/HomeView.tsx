import {Container, Grid, Box, Typography, Button, Paper} from '@mui/material'
import {Link as RouterLink} from 'react-router-dom'
import EventIcon from '@mui/icons-material/Event'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import StatCard from '../components/StatCard'
import PageHeader from '../components/PageHeader'
import { useSelector } from 'react-redux'
import type { RootState } from '../context/store'

const stats = [
    {label: 'Rutinas activas', value: '3', icon: <EventIcon/>},
    {label: 'Ejercicios disponibles', value: '24', icon: <DirectionsRunIcon/>},
    {label: 'Sesiones este mes', value: '12', icon:<TrendingUpIcon/>},
]

const quickLinks = [
    {
        title: 'Mis Rutinas',
        description: 'Consulta y organiza tus rutinas de entrenamiento personalizadas.',
        path: '/app/rutinas',
        color: 'primary.main',
    },
    {
        title: 'Ejercicios',
        description: 'Explora el catalogo completo de los ejercicios disponibles.',
        path: '/app/ejercicios',
        color: 'secondary.main',
    },
    {
        title: 'Eventos',
        description: 'Inscribete a los proximos eventos y actividades del gimnasio.',
        path: '/app/eventos',
        color: 'success.main',
    },
    {
        title: 'Mi Progreso',
        description: 'Visualiza la evolucion de tu rendimiento a lo largo del tiempo.',
        path: '/app/progreso',
        color: 'warning.main',
    },
]

export default function HomeView() {
    const auth = useSelector((state: RootState) => state.auth)
    return (
        <Container maxWidth="lg" sx={{py: 5}}>
            {/*Hero welcome*/}
            <Box sx={{mb: 6, p: {xs: 3, md: 5}, borderRadius: 3, background: 'linear-gradient(135deg, #1a56db 0%, #7c3aed 100%)', color: 'white', position: 'relative', overflow: 'hidden',}}>
                <Box sx={{position: 'absolute', top: -30, right: -30, width: 180, height: 180, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.08',}}/>
                <Box sx={{position: 'absolute', bottom: -50, right: 80, width: 120, height: 120, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.0',}}/>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 1.5, mb: 1}}>
                   <EmojiEventsIcon sx={{fontSize: 32}}/>
                   <Typography variant="h4" component="h1" sx={{fontWeight: 800}}>
                        ¡Bienvenido, {auth.user?.split(' ')[0] ?? 'Usuario'}!
                   </Typography>
                </Box>
                <Typography variant="body1" sx={{opacity: 0.85, maxWidth:520}}>
                    Gestiona tu actividad fisica, sigue tu proceso y mantente al dia con los eventos del gimnasio desde un solo lugar.
                </Typography>
                <Button component={RouterLink} to="/app/perfil" variant="contained" sx={{mt: 3, bgcolor: 'rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(4px)', '&:hover': {bgcolor: 'rgba(255,255,255,0.3)'},}} endIcon={<ArrowForwardIcon/>}>
                    Ver mi perfil
                </Button>
            </Box>

            {/*Stats*/}
            <PageHeader title="Resumen" subtitle="Tu actividad en numeros"/>
            <Grid container spacing={3} sx={{mb: 6}}>
                {stats.map((stat) => (
                    <Grid size={{xs: 12, sm: 6, md: 3}} key={stat.label}>
                        <StatCard label={stat.label} value={stat.value} icon={stat.icon}/>
                    </Grid>
                ))}
            </Grid>
            {/*Quick access*/}
            <PageHeader title="Acceso rapido" subtitle="Navega a las secciones principales"/>
            <Grid container spacing={3}>
                {quickLinks.map((link) => (
                    <Grid size={{xs: 12, sm: 6}} key={link.path}>
                        <Paper
                            variant="outlined" sx={{p: 3, borderRadius: 3, height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.2s ease', '&:hover': {borderColor: link.color, boxShadow: `0 4px 14px rgba(0,0,0,0.08)`, transform: 'translateY(-2px)',},}}>
                            <Box sx={{width: 10, height: 4, borderRadius: 2, bgcolor: link.color, mb: 2,}}/>
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                {link.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 2 }}>
                                {link.description}
                            </Typography>
                            <Button component={RouterLink} to={link.path} variant="text" size="small" endIcon={<ArrowForwardIcon />} sx={{ alignSelf: 'flex-start', px: 0 }}>
                                Ir a {link.title}
                            </Button>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Container>
    )
}