import { Link as RouterLink, useLocation } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Container,} from '@mui/material'
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter"
import { useSelector } from 'react-redux'
import type { RootState } from '../context/store'

const navItems = [
    { label: 'Inicio', path: '/'},
    { label: 'Ejercicios', path: '/ejercicios'},
    { label: 'Rutinas', path: '/rutinas'},
    { label: 'Eventos', path: '/eventos'},
    { label: 'Progreso', path: '/progreso'},
]

export default function Navbar() {
    const location = useLocation()
    const auth = useSelector((state: RootState) => state.auth)
    return (
        <AppBar position="sticky" color="default" elevation={0} sx={{borderBottom: 1, borderColor: 'divider', bgcolor:'background.paper'}}>
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{gap: 2}}>
                    <Box component={RouterLink} to="/" sx={{display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'primary.main', mr: 2}}>
                        <FitnessCenterIcon/>
                        <Typography variant="h6" component="span" sx={{fontWeight: 700, color: 'text.primary'}}>
                            FitApp
                        </Typography>
                    </Box>
                    <Box sx={{display: {xs: 'none', md: 'flex'}, gap: 1, flexGrow: 1}}>
                        {navItems.map((item) => {
                            const active = location.pathname === item.path
                            return (
                                <Button key={item.path} component={RouterLink} to={item.path} color={active ? 'primary' : 'inherit'} sx={{fontWeight: active ? 700 : 500}}>
                                    {item.label}
                                </Button>
                            )
                        })}
                    </Box>
                    <Box sx={{flexGrow: {xs: 1, md: 0}}}/>
                    <Button component={RouterLink} to="/perfil" sx={{textTransform: 'none', gap: 1,}} color="inherit">
                        <Avatar sx={{width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14}}>
                            {auth.user?.charAt(0) ?? 'U'}
                        </Avatar>
                        <Box sx={{display: {xs: 'none', sm: 'block'}, textAlign: 'left'}}>
                            <Typography variant="body2" sx={{fontWeight: 600, lineHeight: 1.1}}>
                                {auth.user ?? 'Usuario'}
                            </Typography>
                        </Box>
                    </Button>
                </Toolbar>
                {/*Navegacion movil*/}
                <Box sx={{display: {xs: 'flex', md: 'none'}, gap: 0.5, pb: 1, overflowX: 'auto'}}>
                    {navItems.map((item) => {
                        const active = location.pathname === item.path
                        return (
                            <Button key={item.path} size="small" component={RouterLink} to={item.path}
                                    color={active ? 'primary' : 'inherit'}
                                    sx={{fontWeight: active ? 700 : 500, flexShrink: 0}}>
                                {item.label}
                            </Button>
                        )
                    })}
                </Box>
            </Container>
        </AppBar>
    )
}
