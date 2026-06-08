import {Container, Box, Typography, Avatar, Card, CardContent, Chip, Divider, Grid, Paper,} from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import BadgeIcon from '@mui/icons-material/Badge'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import PageHeader from '../components/PageHeader'
import { useSelector } from 'react-redux'
import type { RootState } from '../context/store'

const roleLabels: Record<string, string> = {
    ADMIN: 'Administrador',
    COACH: 'Entrenador',
    USER: 'Usuario',
}

const roleColors: Record<string, 'error' | 'warning' | 'primary'> = {
    ADMIN: 'error',
    COACH: 'warning',
    USER: 'primary',
}

export default function ProfileView() {
    const reduxAuth = useSelector((state: RootState) => state.auth)
    const user = reduxAuth.profile ?? {
        id: 0,
        name: reduxAuth.user ?? 'Usuario',
        email: 'No disponible',
        roles: reduxAuth.role ? [reduxAuth.role] : [],
    }

    const initials = user.name
        .split(' ')
        .slice(0, 2)
        .map((n) => n.charAt(0))
        .join('')
        .toUpperCase()

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <PageHeader title="Mi Perfil" subtitle="Información de tu cuenta" />

            {/* Profile card */}
            <Card variant="outlined" sx={{ mb: 4, borderRadius: 3 }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                        <Avatar sx={{width: 80, height: 80, bgcolor: 'primary.main', fontSize: 28, fontWeight: 700,}}>
                            {initials}
                        </Avatar>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                {user.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {user.email}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 0.75, mt: 1, flexWrap: 'wrap' }}>
                                {user.roles.map((role) => (
                                    <Chip key={role} label={roleLabels[role] ?? role} color={roleColors[role] ?? 'default'} size="small" sx={{ fontWeight: 600 }}/>
                                ))}
                            </Box>
                        </Box>
                    </Box>

                    <Divider sx={{ mb: 3 }} />

                    {/* Info rows */}
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6}}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <PersonIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Nombre completo
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        {user.name}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6}}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <EmailIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Correo electrónico
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        {user.email}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6}}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <BadgeIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        ID de usuario
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        #{user.id}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6}}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <FitnessCenterIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Estado de sesión
                                    </Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        {reduxAuth.isAuthenticated ? 'Autenticado' : 'No autenticado'}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Roles section */}
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Permisos y roles
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {user.roles.length > 0 ? (
                        user.roles.map((role) => (
                            <Chip key={role} label={roleLabels[role] ?? role} color={roleColors[role] ?? 'default'} variant="outlined" sx={{ fontWeight: 600 }}/>
                        ))
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            Sin roles asignados.
                        </Typography>
                    )}
                </Box>
            </Paper>
        </Container>
    )
}