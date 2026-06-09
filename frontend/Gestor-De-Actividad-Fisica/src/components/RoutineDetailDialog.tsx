import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Chip,
    Divider,
    List,
    ListItem,
    ListItemText,
    Stack,
} from '@mui/material'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'

import type { Routine } from '../types'

interface RoutineDetailDialogProps {
    open: boolean
    onClose: () => void
    routine: Routine | null
}

export default function RoutineDetailDialog({
    open,
    onClose,
    routine,
}: RoutineDetailDialogProps) {
    if (!routine) return null

    const formattedDate = (() => {
        try {
            return new Date(routine.creationDate).toLocaleDateString(
                'es-CO',
                {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                }
            )
        } catch {
            return routine.creationDate
        }
    })()

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
        >
            <DialogTitle>
                <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center"}} spacing={2}>
                    <Typography variant="h5" sx={{fontWeight:700}} >
                        {routine.name}
                    </Typography>

                    <Chip label={ routine.isPredefined ? 'Predefinida' : 'Personalizada'}
                        color={routine.isPredefined
                                ? 'primary'
                                : 'secondary'
                        }
                    />
                </Stack>
            </DialogTitle>

            <DialogContent dividers>
                {/* Información General */}
                <Box sx={{mb:3}}>
                    <Typography variant="h6" gutterBottom >
                        Información General
                    </Typography>

                    <Typography variant="body1" color="text.secondary" >
                        {routine.description || 'Sin descripción disponible'}
                    </Typography>

                    <Box sx={{mt: 2, display:"flex", alignItems:"center", gap: 1}}>
                        <CalendarTodayIcon fontSize="small" color="action"  />
                        <Typography variant="body2" color="text.secondary" >
                            Creada el {formattedDate}
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Ejercicios */}
                <Box>
                    <Typography variant="h6" gutterBottom >
                        Ejercicios de la Rutina
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }} >
                        {routine.exercises?.length || 0} ejercicio
                        {(routine.exercises?.length || 0) !== 1
                            ? 's'
                            : ''}
                    </Typography>

                    {routine.exercises &&
                    routine.exercises.length > 0 ? (
                        <List>
                            {routine.exercises.map(
                                (exerciseItem, index) => (
                                    <ListItem key={ exerciseItem.exercise.id } sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 2, }} >
                                        <ListItemText
                                            primary={
                                                <Box sx={{display:"flex", alignItems:"center", gap: 1}} >
                                                    <FitnessCenterIcon fontSize="small"  color="primary" />

                                                    <Typography sx={{ fontWeight: 600 }}>
                                                        {index + 1}.{' '}
                                                        {exerciseItem .exercise.name}
                                                    </Typography>
                                                </Box>
                                            }
                                            secondary={
                                                <Box sx={{mt: 1}}>
                                                    <Typography variant="body2">
                                                        <strong>
                                                            Series:
                                                        </strong>{' '}
                                                        {exerciseItem.sets ?? 0}
                                                    </Typography>

                                                    <Typography variant="body2">
                                                        <strong>
                                                            Repeticiones:
                                                        </strong>{' '}
                                                        {exerciseItem.repetitions ??
                                                            0}
                                                    </Typography>

                                                    <Typography variant="body2">
                                                        <strong>
                                                            Tiempo
                                                            objetivo:
                                                        </strong>{' '}
                                                        {exerciseItem.timeGoal ??
                                                            0}{' '}
                                                        min
                                                    </Typography>

                                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, }} >
                                                        {exerciseItem.exercise.description}
                                                    </Typography>
                                                </Box>
                                            }
                                        />
                                    </ListItem>
                                )
                            )}
                        </List>
                    ) : (
                        <Typography color="text.secondary">
                            Esta rutina aún no tiene ejercicios asignados.
                        </Typography>
                    )}
                </Box>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} variant="contained">
                    Cerrar
                </Button>
            </DialogActions>
        </Dialog>
    )
}