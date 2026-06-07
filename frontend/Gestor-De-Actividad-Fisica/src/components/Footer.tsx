import {Box, Container, Typography} from '@mui/material'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'

export default function Footer() {
    return (
        <Box component="footer" sx={{borderTop: 1, borderColor: 'divider', mt: 6, py: 3, bgcolor: 'background.paper'}}>
            <Container maxWidth="lg">
                <Box sx={{display: 'flex', flexDirection: {xs: 'column', sm: 'row'}, alignItems: 'center', justifyContent: 'space-between', gap: 1}}>
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main'}}>
                        <FitnessCenterIcon fontSize="small"/>
                        <Typography variant="subtitle2" sx={{color: 'text.primary', fontWeight: 700}}>
                            FitApp
                        </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                        Gestor de Actividad Física
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}