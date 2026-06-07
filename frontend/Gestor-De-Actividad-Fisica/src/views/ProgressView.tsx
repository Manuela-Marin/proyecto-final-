import { useEffect } from 'react'
import {Container, Grid, Card, CardContent, Typography, Box, Chip, LinearProgress, Divider,} from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import RepeatIcon from '@mui/icons-material/Repeat'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import NoteIcon from '@mui/icons-material/Note'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchProgressThunk } from '../context/progressSlice'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import StatCard from '../components/StatCard'

function effortLabel(effort: number): string {
    if (effort <= 2) return 'Ligero'
    if (effort <= 4) return 'Moderado'
    if (effort <= 6) return 'Intenso'
    if (effort <= 8) return 'Muy intenso'
    return 'Máximo'
}

function effortColor(effort: number): 'success' | 'warning' | 'error' {
    if (effort <= 3) return 'success'
    if (effort <= 6) return 'warning'
    return 'error'
}

export default function ProgressView() {
    const dispatch = useDispatch<AppDispatch>()
    const { data: progressList, loading, error } = useSelector(
        (state: RootState) => state.progress,
    )

    useEffect(() => {
        dispatch(fetchProgressThunk())
    }, [dispatch])

    const totalSessions = progressList?.length ?? 0
    const avgEffort = progressList?.length
        ? Math.round(progressList.reduce((sum, p) => sum + p.effort, 0) / progressList.length)
        : 0
    const totalTime = progressList?.reduce((sum, p) => sum + p.realTime, 0) ?? 0
    const totalReps = progressList?.reduce((sum, p) => sum + p.repetitions, 0) ?? 0

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <PageHeader title="Mi Progreso" subtitle="Visualiza la evolución de tu entrenamiento a lo largo del tiempo"/>

            {/* Summary stats */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3}}>
                    <StatCard label="Sesiones registradas" value={String(totalSessions)} icon={<TrendingUpIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3}}>
                    <StatCard label="Esfuerzo promedio" value={`${avgEffort}/10`} icon={<WhatshotIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3}}>
                    <StatCard label="Tiempo total (min)" value={String(totalTime)} icon={<AccessTimeIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3}}>
                    <StatCard label="Repeticiones totales" value={String(totalReps)} icon={<RepeatIcon />} />
                </Grid>
            </Grid>

            <PageHeader title="Historial de sesiones" />

            <DataStateWrapper loading={loading} error={error} isEmpty={(progressList?.length ?? 0) === 0} emptyMessage="Aún no tienes sesiones de entrenamiento registradas." onRetry={() => dispatch(fetchProgressThunk())}>
                <Grid container spacing={3}>
                    {progressList?.map((entry) => (
                        <Grid size={{ xs: 12, md: 6}} key={entry.id}>
                            <Card variant="outlined" sx={{ height: '100%' }}>
                                <CardContent>
                                    {/* Header */}
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                        <Box>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                                {entry.routine?.name ?? 'Sesión libre'}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {new Date(entry.date).toLocaleDateString('es-CO', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                })}
                                            </Typography>
                                        </Box>
                                        <Chip label={effortLabel(entry.effort)} color={effortColor(entry.effort)} size="small" sx={{ fontWeight: 600 }}/>
                                    </Box>

                                    {/* Effort bar */}
                                    <Box sx={{ mb: 2 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                            <Typography variant="caption" color="text.secondary">
                                                Esfuerzo
                                            </Typography>
                                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                                {entry.effort}/10
                                            </Typography>
                                        </Box>
                                        <LinearProgress variant="determinate" value={entry.effort * 10} color={effortColor(entry.effort)} sx={{ height: 6, borderRadius: 3 }}/>
                                    </Box>

                                    <Divider sx={{ my: 1.5 }} />

                                    {/* Stats row */}
                                    <Box sx={{ display: 'flex', gap: 3 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <RepeatIcon fontSize="small" color="action" />
                                            <Typography variant="body2">
                                                <strong>{entry.repetitions}</strong> reps
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <AccessTimeIcon fontSize="small" color="action" />
                                            <Typography variant="body2">
                                                <strong>{entry.realTime}</strong> min
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* Notes */}
                                    {entry.notes && (
                                        <Box sx={{ mt: 2, display: 'flex', gap: 0.75, alignItems: 'flex-start' }}>
                                            <NoteIcon fontSize="small" color="action" sx={{ mt: 0.2 }} />
                                            <Typography variant="body2" color="text.secondary">
                                                {entry.notes}
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </DataStateWrapper>
        </Container>
    )
}