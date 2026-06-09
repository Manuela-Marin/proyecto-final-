import { Link as RouterLink, useLocation, useNavigate} from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Container, Menu, MenuItem} from '@mui/material'
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter"
import { useSelector, useDispatch } from 'react-redux'
import { persistor, type RootState} from '../context/store'
import NotificationBell from './NotificationBell'
import { useState } from 'react'
import { logout } from '../context/authSlice'

const navItems = [
    { label: 'Ejercicios', path: '/app/ejercicios'},
    { label: 'Rutinas', path: '/app/rutinas'},
    { label: 'Eventos', path: '/app/eventos'},
    { label: 'Progreso', path: '/app/progreso'},
    { label: 'Mensajería', path: '/app/mensajeria'},
]

export default function Navbar() {
    const location = useLocation()
    const auth = useSelector((state: RootState) => state.auth)
    const homePath = location.pathname.startsWith('/app') ? '/app' : '/'
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

    
    const handleLogout = () => {
        dispatch(logout())
        persistor.purge()        
        setAnchorEl(null)
        navigate('/login')
    }

    return (
        <AppBar position="sticky" color="default" elevation={0} sx={{borderBottom: 1, borderColor: 'divider', bgcolor:'background.paper'}}>
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{gap: 2}}>
                    <Box component={RouterLink} to={homePath} sx={{display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'primary.main', mr: 2}}>
                        <FitnessCenterIcon/>
                        <Typography variant="h6" component="span" sx={{fontWeight: 700, color: 'text.primary'}}>
                            FitApp
                        </Typography>
                    </Box>
                    <Box sx={{display: {xs: 'none', md: 'flex'}, gap: 1, flexGrow: 1}}>
                        <Button component={RouterLink} to={homePath} color={location.pathname === homePath ? 'primary' : 'inherit'} sx={{fontWeight: location.pathname === homePath ? 700 : 500}}>
                            Inicio
                        </Button>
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
                    {auth.isAuthenticated && <NotificationBell />}
                    {auth.isAuthenticated ? (
                        <>
                            <Button onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ textTransform: 'none', gap: 1 }} color="inherit">
                                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>
                                    {auth.user?.charAt(0) ?? 'U'}
                                </Avatar>

                                <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'left' }}>
                                    <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.1 }}>
                                        {auth.user ?? 'Usuario'}
                                    </Typography>
                                </Box>
                            </Button>

                            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                                <MenuItem component={RouterLink} to="/app/perfil">
                                    Perfil
                                </MenuItem>

                                <MenuItem onClick={handleLogout}>
                                    Cerrar sesión
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
                            <Button component={RouterLink} to="/login" color="inherit">
                                Iniciar sesión
                            </Button>
                            <Button component={RouterLink} to="/register" variant="contained">
                                Registrarse
                            </Button>
                        </Box>
                    )}
                </Toolbar>
                {/*Navegacion movil*/}
                <Box sx={{display: {xs: 'flex', md: 'none'}, gap: 0.5, pb: 1, overflowX: 'auto'}}>
                    <Button size="small" component={RouterLink} to={homePath} color={location.pathname === homePath ? 'primary' : 'inherit'} sx={{fontWeight: location.pathname === homePath ? 700 : 500, flexShrink: 0}}>
                        Inicio
                    </Button>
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
