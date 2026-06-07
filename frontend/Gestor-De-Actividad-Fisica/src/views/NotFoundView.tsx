import { Container, Box, Typography, Button } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import HomeIcon from '@mui/icons-material/Home'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'

export default function NotFoundView() {
    return (
        <Container maxWidth="sm" sx={{ py: 10 }}>
            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 2,}}>
                <SentimentDissatisfiedIcon sx={{ fontSize: 80, color: 'text.disabled' }}/>
                <Typography variant="h1" sx={{fontSize: { xs: 72, md: 96 }, fontWeight: 900, color: 'primary.main', lineHeight: 1,}}>
                    404
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Página no encontrada
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    La ruta que estás buscando no existe o fue movida.
                </Typography>
                <Button component={RouterLink} to="/" variant="contained" startIcon={<HomeIcon />} sx={{ mt: 2 }}>
                    Volver al inicio
                </Button>
            </Box>
        </Container>
    )
}