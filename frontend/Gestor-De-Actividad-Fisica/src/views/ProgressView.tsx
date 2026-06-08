import { useEffect, useState } from 'react'
import {
    Container, Grid, Card, CardContent, Typography, Box, Chip, LinearProgress, Divider,
    Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    MenuItem, Slider, Stack
} from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import RepeatIcon from '@mui/icons-material/Repeat'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import NoteIcon from '@mui/icons-material/Note'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../context/store'
import { fetchProgressThunk, createProgressThunk, updateProgressThunk, deleteProgressThunk } from '../context/progressSlice'
import { fetchRoutinesThunk } from '../context/routinesSlice'
import PageHeader from '../components/PageHeader'
import DataStateWrapper from '../wrappers/DataStateWrapper'
import StatCard from '../components/StatCard'
import { type Progress, type ProgressCreate } from '../types'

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
    const { data: progressList, loading, error, submitting } = useSelector(
        (state: RootState) => state.progress,
    )
    const { data: routines } = useSelector((state: RootState) => state.routines)
    const { user } = useSelector((state: RootState) => state.auth)

    // Form state
    const [open, setOpen] = useState(false)
    const [editingProgress, setEditingProgress] = useState<Progress | null>(null)
    const [formData, setFormData] = useState<ProgressCreate>({
        routineId: 0,
        repetitions: 0,
        realTime: 0,
        effort: 5,
        notes: ''
    })

    const [deleteId, setDeleteId] = useState<number | null>(null)

    const { profile } = useSelector(
        (state: RootState) => state.auth
    )

    useEffect(() => {
        dispatch(
            fetchProgressThunk({
                userId: profile?.id
            })
        )
        dispatch(fetchRoutinesThunk())
    }, [dispatch, user])

    const handleOpen = (progress?: Progress) => {
        if (progress) {
            setEditingProgress(progress)
            setFormData({
                routineId: progress.routine?.id || 0,
                repetitions: progress.repetitions,
                realTime: progress.realTime,
                effort: progress.effort,
                notes: progress.notes
            })
        } else {
            setEditingProgress(null)
            setFormData({
                routineId: 0,
                repetitions: 0,
                realTime: 0,
                effort: 5,
                notes: ''
            })
        }
        setOpen(true)
    }

    const handleSubmit = async () => {
        if (editingProgress) {
            await dispatch(updateProgressThunk({ id: editingProgress.id, data: formData }))
        } else {
            await dispatch(createProgressThunk(formData))
        }
        setOpen(false)
    }

    const handleDelete = async () => {
        if (deleteId) {
            await dispatch(deleteProgressThunk(deleteId))
            setDeleteId(null)
        }
    }

    const totalSessions = progressList?.length ?? 0
    const avgEffort = progressList?.length
        ? Math.round(progressList.reduce((sum, p) => sum + p.effort, 0) / progressList.length * 10) / 10
        : 0
    const totalTime = progressList?.reduce((sum, p) => sum + p.realTime, 0) ?? 0
    const totalReps = progressList?.reduce((sum, p) => sum + p.repetitions, 0) ?? 0

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <PageHeader title="Mi Progreso" subtitle="Visualiza la evolución de tu entrenamiento a lo largo del tiempo" />
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
                    Registrar Sesión
                </Button>
            </Box>

            {/* Summary stats */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Sesiones registradas" value={String(totalSessions)} icon={<TrendingUpIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Esfuerzo promedio" value={`${avgEffort}/10`} icon={<WhatshotIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Tiempo total (min)" value={String(totalTime)} icon={<AccessTimeIcon />} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard label="Repeticiones totales" value={String(totalReps)} icon={<RepeatIcon />} />
                </Grid>
            </Grid>

            <PageHeader title="Historial de sesiones" />

            <DataStateWrapper loading={loading} error={error} isEmpty={(progressList?.length ?? 0) === 0} emptyMessage="Aún no tienes sesiones de entrenamiento registradas." onRetry={() => dispatch(fetchProgressThunk({ userId: profile?.id }))}>
                <Grid container spacing={3}>
                    {progressList?.map((entry) => (
                        <Grid size={{ xs: 12, md: 6 }} key={entry.id}>
                            <Card variant="outlined" sx={{ height: '100%', position: 'relative' }}>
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
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 0.5 }}>
                                            <Chip label={effortLabel(entry.effort)} color={effortColor(entry.effort)} size="small" sx={{ fontWeight: 600 }} />
                                            <IconButton size="small" onClick={() => handleOpen(entry)}>
                                                <EditIcon fontSize="inherit" />
                                            </IconButton>
                                            <IconButton size="small" color="error" onClick={() => setDeleteId(entry.id)}>
                                                <DeleteIcon fontSize="inherit" />
                                            </IconButton>
                                        </Box>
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
                                        <LinearProgress variant="determinate" value={entry.effort * 10} color={effortColor(entry.effort)} sx={{ height: 6, borderRadius: 3 }} />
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

            {/* Form Dialog */}
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editingProgress ? 'Editar Sesión' : 'Registrar Nueva Sesión'}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={3}>
                        <Grid size={12}>
                            <TextField
                                select
                                label="Rutina realizada"
                                fullWidth
                                value={formData.routineId || ''}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        routineId: Number(e.target.value),
                                    })
                                }
                                required
                            >
                                <MenuItem value={0}>
                                    <em>Selecciona una rutina</em>
                                </MenuItem>

                                {routines?.map((r) => (
                                    <MenuItem
                                        key={r.id}
                                        value={r.id}
                                    >
                                        {r.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid size={6}>
                            <TextField
                                label="Repeticiones totales"
                                type="number"
                                fullWidth
                                value={formData.repetitions}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        repetitions: Number(e.target.value),
                                    })
                                }
                            />
                        </Grid>

                        <Grid size={6}>
                            <TextField
                                label="Tiempo real (minutos)"
                                type="number"
                                fullWidth
                                value={formData.realTime}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        realTime: Number(e.target.value),
                                    })
                                }
                            />
                        </Grid>

                        <Grid size={12}>
                            <Typography
                                gutterBottom
                                variant="body2"
                                color="text.secondary"
                            >
                                Nivel de esfuerzo percibido:
                                {' '}
                                {formData.effort}/10
                                {' '}
                                ({effortLabel(formData.effort)})
                            </Typography>

                            <Slider
                                value={formData.effort}
                                min={1}
                                max={10}
                                step={1}
                                marks
                                onChange={(_, val) =>
                                    setFormData({
                                        ...formData,
                                        effort: val as number,
                                    })
                                }
                                color={effortColor(formData.effort)}
                            />
                        </Grid>

                        <Grid size={12}>
                            <TextField
                                label="Notas / Sensaciones"
                                multiline
                                rows={3}
                                fullWidth
                                value={formData.notes}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        notes: e.target.value,
                                    })
                                }
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={submitting || formData.routineId === 0}
                    >
                        Guardar Registro
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation */}
            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
                <DialogTitle>Eliminar registro</DialogTitle>
                <DialogContent>
                    <Typography>¿Estás seguro de que deseas eliminar este registro de progreso?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteId(null)}>Cancelar</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">Eliminar</Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}
